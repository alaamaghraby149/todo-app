const path = require('node:path');
const { METHODS } = require('node:http');
const { styleText } = require('node:util');
const { Router } = require('express');

try {
  process.loadEnvFile();
} catch {
  // no .env file
}

const args = process.argv.slice(2);
const verbose = args.includes('-v') || args.includes('--verbose');
const pathFilter = args.find((arg) => arg.startsWith('--path='))?.slice('--path='.length);
const appPath = path.resolve(args.find((arg) => !arg.startsWith('-')) ?? 'src/app.js');

const METHOD_COLORS = { GET: 'blue', HEAD: 'gray', POST: 'yellow', PUT: 'yellow', PATCH: 'yellow', DELETE: 'red', ANY: 'red' };

const originalUse = Router.prototype.use;
Router.prototype.use = function use(...useArgs) {
  const mountPath = typeof useArgs[0] === 'string' ? useArgs[0] : '/';
  const start = this.stack.length;
  const result = originalUse.apply(this, useArgs);
  this.stack.slice(start).forEach((layer) => {
    layer.mountPath = mountPath;
  });
  return result;
};

const joinPaths = (...parts) => {
  const joined = parts.join('/').replace(/\/+/g, '/');
  return joined.length > 1 ? joined.replace(/\/$/, '') : joined;
};

const getModuleName = (file) => {
  const { name, dir } = path.parse(file);
  return name === 'index' ? path.basename(dir) : name;
};

const buildHandlerIndex = () => {
  const index = new Map();

  for (const [file, mod] of Object.entries(require.cache)) {
    if (file.includes(`${path.sep}node_modules${path.sep}`)) continue;
    if (!mod.exports || typeof mod.exports !== 'object') continue;

    const owner = getModuleName(file);

    for (const [name, value] of Object.entries(mod.exports)) {
      if (typeof value === 'function') index.set(value, `${owner}@${name}`);
    }
  }

  return index;
};

const describeHandler = (handler, handlerIndex) =>
  handlerIndex.get(handler) ?? (handler.name || 'Closure');

const groupByMethod = (route) => {
  const groups = new Map();

  for (const routeLayer of route.stack) {
    const method = routeLayer.method?.toUpperCase() ?? 'ANY';
    if (!groups.has(method)) groups.set(method, []);
    groups.get(method).push(routeLayer.handle);
  }

  if (groups.size >= METHODS.length) {
    return new Map([['ANY', [...groups.values()][0]]]);
  }

  return groups;
};

const withHead = (method) => (method === 'GET' ? ['GET', 'HEAD'] : [method]);

const collectRoutes = (stack, prefix = '', inherited = []) => {
  const routes = [];
  const middlewares = [...inherited];

  for (const layer of stack) {
    if (layer.route) {
      for (const [method, handlers] of groupByMethod(layer.route)) {
        routes.push({
          methods: withHead(method),
          path: joinPaths(prefix, layer.route.path),
          action: handlers.at(-1),
          middlewares: [...middlewares, ...handlers.slice(0, -1)],
        });
      }
    } else if (layer.handle?.stack) {
      routes.push(...collectRoutes(layer.handle.stack, joinPaths(prefix, layer.mountPath), middlewares));
    } else if (prefix) {
      middlewares.push(layer.handle);
    }
  }

  return routes;
};

const colorPath = (routePath) =>
  routePath.replace(/:\w+\??/g, (param) => styleText('yellow', param));

const printRoutes = (routes, handlerIndex) => {
  const width = Math.max(process.stdout.columns ?? 120, 80);
  const methodWidth = Math.max(...routes.map((route) => route.methods.join('|').length)) + 2;

  console.log();

  for (const route of routes) {
    const methodText = route.methods.join('|');
    const action = describeHandler(route.action, handlerIndex);
    const dotsCount = Math.max(width - 4 - methodWidth - route.path.length - action.length, 3);

    const methods = route.methods
      .map((method) => styleText(METHOD_COLORS[method] ?? 'white', method))
      .join(styleText('gray', '|'));

    console.log(
      `  ${methods}${' '.repeat(methodWidth - methodText.length)}${colorPath(route.path)} ` +
        `${styleText('gray', '.'.repeat(dotsCount))} ${action}`,
    );

    if (verbose) {
      for (const middleware of route.middlewares) {
        console.log(`  ${' '.repeat(methodWidth)}${styleText('gray', `⇂ ${describeHandler(middleware, handlerIndex)}`)}`);
      }
    }
  }

  console.log();
  console.log(`  ${styleText(['bold', 'blue'], `Showing [${routes.length}] routes`)}`);
  console.log();
};

const app = require(appPath);
const handlerIndex = buildHandlerIndex();
const routes = collectRoutes(app.router.stack).filter(
  (route) => !pathFilter || route.path.includes(pathFilter),
);

printRoutes(routes, handlerIndex);

process.exit(0);
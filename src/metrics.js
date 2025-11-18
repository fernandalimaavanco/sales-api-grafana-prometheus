const client = require('prom-client')

const collectDefaultMetrics = client.collectDefaultMetrics
collectDefaultMetrics()

const httpRequestsTotal = new client.Counter({
  name: 'http_requests_total',
  help: 'Total de requisicoes HTTP',
  labelNames: ['method', 'route', 'status']
})

const httpRequestDurationSeconds = new client.Histogram({
  name: 'http_request_duration_seconds',
  help: 'Duracao das requisicoes HTTP em segundos',
  labelNames: ['method', 'route', 'status'],
  buckets: [0.05, 0.1, 0.3, 0.5, 1, 2, 5]
})

function metricsMiddleware(req, res, next) {
  const start = process.hrtime.bigint()

  res.on('finish', () => {
    const end = process.hrtime.bigint()
    const diffNs = Number(end - start)
    const diffSec = diffNs / 1e9

    const labels = {
      method: req.method,
      route: req.route && req.route.path ? req.route.path : req.path,
      status: String(res.statusCode)
    }

    httpRequestsTotal.inc(labels)
    httpRequestDurationSeconds.observe(labels, diffSec)
  })

  next()
}

async function metricsEndpoint(req, res) {
  res.set('Content-Type', client.register.contentType)
  const metrics = await client.register.metrics()
  res.end(metrics)
}

module.exports = {
  metricsMiddleware,
  metricsEndpoint
}

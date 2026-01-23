export default defineEventHandler((event) => {
  throw createError({
    statusCode: 501,
    statusMessage: 'Not Implemented',
    data: { info: 'This is a test endpoint that is not yet implemented.' }
  })
})
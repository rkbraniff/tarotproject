// Simple Socket.IO signaling server for Option B (P2P). For local dev only.
import { createServer } from 'http'
import { Server } from 'socket.io'

const httpServer = createServer()
const io = new Server(httpServer, { cors: { origin: '*' } })

io.on('connection', (socket) => {
  socket.on('join', (room: string) => {
    const clients = io.sockets.adapter.rooms.get(room)
    if (clients && clients.size >= 2) {
      socket.emit('full')
      return
    }
    socket.join(room)
    socket.to(room).emit('peer-joined', socket.id)
  })

  socket.on('signal', ({ room, data }) => {
    socket.to(room).emit('signal', { from: socket.id, data })
  })

  socket.on('disconnect', () => {})
})

const port = process.env['PORT'] ? Number(process.env['PORT']) : 4001
httpServer.listen(port, () => console.log(`Signaling server on :${port}`))

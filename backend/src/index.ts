import { PrismaClient } from './generated/prisma/edge'
import { withAccelerate } from '@prisma/extension-accelerate'
import { Hono } from 'hono'
import { sign } from 'hono/jwt'

const app = new Hono<{
  Bindings:{
    DATABASE_URL:string,
    JWT_SECRET:string
  }
}>();


app.post('/api/v1/user/signin',(c)=>{

})

app.post('/api/v1/user/signup', async (c) => {
  const prisma = new PrismaClient({
    datasourceUrl: c.env.DATABASE_URL,
  }).$extends(withAccelerate())

  const body= await c.req.json();
  const user= await prisma.user.create({
    data:{
      email:body.email,
      password:body.password
    }
   })

  const token=await sign({id:user.id}, c.env.JWT_SECRET);

  return c.json({
    jwt:token
  })

})

app.post('/api/v1/user/signin',(c)=>{

})

app.post('/api/v1/blog',(c)=>{

})

app.put('/api/v1/blog', (c)=>{

})

app.get('/api/v1/blog/:id', (c)=>{

})

app.get('/api/v1/blog/bulk',(c)=>{

})

export default app
import { Request, Response } from "express"
import { prisma } from "@/database/prisma"
import { z } from "zod"


class TeamsController {
    async create(request: Request, response: Response) {
      const bodySchema = z.object({
        name: z.string().min(2),
        description: z.string()
      })
    
      const { name, description } = bodySchema.parse(request.body)

     const teams = await prisma.teams.create({
        data: {
           name,
           description
        }
      })
    
      return response.json({teams})
    }

    async remove(request: Request, response: Response) {
      const paramsSchema = z.object({
        id: z.string().uuid()
      })
    
    const { id } = paramsSchema.parse(request.params)
    
     await prisma.teams.delete({
      where: {
        id
      }
    })

     return response.json()

    }
}

export { TeamsController }
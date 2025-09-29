import { Request, Response } from "express"
import { prisma } from "@/database/prisma"
import { z } from "zod"


class TaskController {
    async create(request: Request, response: Response) {
        const bodySchema = z.object({
            title: z.string(),
            description: z.string(),
            assigned_to: z.string().uuid(),
            team_id: z.string().uuid()
        })

        const { title, description, assigned_to, team_id} = bodySchema.parse(request.body)
    
      await prisma.tasks.create({
        data: {
           title,
           description,
           assignedTo: assigned_to,
           teamId: team_id
        }
      })

      return response.json()
    }

    async index(request: Request, response: Response) {
    const task = await prisma.tasks.findMany({
      include: {
        user: { select: { name: true, email: true } },
      },
    })

    return response.json(task)
  }

  async remove(request: Request, response: Response) {
      const paramsSchema = z.object({
        id: z.string().uuid()
      })
    
    const { id } = paramsSchema.parse(request.params)
    
     await prisma.tasks.delete({
      where: {
        id
      }
    })

     return response.json()

    }
}

export { TaskController }
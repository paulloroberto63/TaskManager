import { Request, Response } from "express"
import { prisma } from "@/database/prisma"
import { z } from "zod"

class TeamMembersController {
    async create(request: Request, response: Response) {
        const bodySchema = z.object({
            user_id: z.string().uuid(),
            team_id: z.string().uuid()
        })

        const { user_id, team_id } = bodySchema.parse(request.body)

        const teamMembers = await prisma.team_members.create({
        data: {
           userId: user_id,
           teamId: team_id
        }
      })

      return response.json({teamMembers})
    }

    async remove(request: Request, response: Response) {
      const paramsSchema = z.object({
        id: z.string().uuid()
      })
    
    const { id } = paramsSchema.parse(request.params)
    
     await prisma.team_members.delete({
      where: {
        id
      }
    })

     return response.json()

    }

    async index(request: Request, response: Response) {
    const teamMembers = await prisma.team_members.findMany({
      include: {
        user: { select: { name: true, email: true,} },
        team: { select: {name: true, description: true,}}
      },
    })

    return response.json(teamMembers)
  }
}

export { TeamMembersController }
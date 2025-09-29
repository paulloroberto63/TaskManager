import { Request, Response } from "express"
import { prisma } from "@/database/prisma"
import { z } from "zod"


class TaskPriorityController {
  async update(request: Request, response: Response) {
    const paramsSchema = z.object({
      id: z.string().uuid(),
    })

    const bodySchema = z.object({
      priority: z.enum(["high", "medium", "low"]),
    })

    const { id } = paramsSchema.parse(request.params)
    const { priority } = bodySchema.parse(request.body)

    await prisma.tasks.update({
      data: {
        priority
     },
      where: {
        id,
      },
    })
    return response.json()
  }
}

export { TaskPriorityController }
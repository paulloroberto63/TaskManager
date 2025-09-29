import { Request, Response } from "express"
import { prisma } from "@/database/prisma"
import { z } from "zod"


class TaskDescriptionController {
  async update(request: Request, response: Response) {
    const paramsSchema = z.object({
      id: z.string().uuid(),
    })

    const bodySchema = z.object({
      description: z.string()
    })

    const { id } = paramsSchema.parse(request.params)
    const { description } = bodySchema.parse(request.body)

    await prisma.tasks.update({
      data: {
        description
     },
      where: {
        id,
      },
    })
    return response.json()
}

}

export { TaskDescriptionController }
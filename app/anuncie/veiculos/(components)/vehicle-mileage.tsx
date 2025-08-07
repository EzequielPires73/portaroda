'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { cn } from '@/lib/utils'
import { AlertTriangleIcon } from 'lucide-react'
import { useVehicles } from '@/providers/vehicles-provider'

const schema = z.object({
  quilometragem: z.string().min(1, 'A quilometragem é obrigatória')
})

export function VahicleMileage() {
  const { form: { watch, register, setValue, formState: { errors } } } = useVehicles();

  const mileage = watch('mileage')

  const onSubmit = (data: any) => {
    console.log(data)
  }

  const formatKm = (value: string) => {
    const clean = value?.replace(/\D/g, '')
    return clean?.replace(/\B(?=(\d{3})+(?!\d))/g, '.')
  }

  return (
    <div className="space-y-4 max-w-md mx-auto">
      <Card className="p-6 flex flex-col gap-2">
        <Label className="text-muted-foreground">Quilometragem rodada</Label>
        <div className="relative flex items-center text-3xl font-semibold text-gray-700">
          <Input
            id="quilometragem"
            {...register('mileage')}
            value={formatKm(mileage?.toString() || '')}
            onChange={(e) => {
              const rawValue = e.target.value.replace(/\D/g, '')
              setValue('mileage', Number(rawValue), { shouldValidate: true })
            }}

            placeholder="0"
            className={cn(
              'bg-transparent outline-none border-b border-gray-400 w-full text-right text-3xl font-semibold',
              errors.mileage && 'border-red-500'
            )}
          />
          <span className="ml-2 text-base text-gray-500">km</span>
        </div>

        {errors.mileage && (
          <Alert variant="destructive" className="mt-2">
            <AlertTriangleIcon className="h-4 w-4" />
            <AlertTitle>{errors.mileage.message}</AlertTitle>
          </Alert>
        )}
      </Card>
    </div>
  )
}

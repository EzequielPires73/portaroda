'use client'

import { z } from 'zod'
import CurrencyInput from 'react-currency-input-field'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { Card } from '@/components/ui/card'
import { Alert, AlertTitle } from '@/components/ui/alert'
import { cn } from '@/lib/utils'
import { AlertTriangleIcon } from 'lucide-react'
import { useVehicles } from '@/providers/vehicles-provider'

const formSchema = z.object({
    preco: z.string().min(1, 'O preço é obrigatório'),
    aceitaTroca: z.boolean().optional()
})

export function VehiclePrice() {
    const {form} = useVehicles();

    const preco = form.watch('price')

    const onSubmit = (data: any) => {
        console.log(data)
    }

    return (
        <div className="space-y-4 max-w-md mx-auto">
            <Card className="p-6 space-y-2">
                <Label className="text-muted-foreground">Preço total</Label>

                <div className="relative flex items-center text-3xl font-semibold text-gray-700">
                    <span className="mr-2">R$</span>
                    <CurrencyInput
                        id="preco"
                        name="preco"
                        placeholder="0"
                        decimalsLimit={2}
                        decimalSeparator=","
                        groupSeparator="."
                        onValueChange={(value) => form.setValue('price', Number(value) || 0)}
                        className={cn(
                            'bg-transparent outline-none border-b border-gray-400 w-full text-right',
                            form.formState.errors.price && 'border-red-500'
                        )}
                        value={preco}
                    />
                    <span className="ml-2 text-gray-400 text-sm">,00</span>
                </div>

                {form.formState.errors.price && (
                    <Alert variant="destructive" className="mt-2">
                        <AlertTriangleIcon className="h-4 w-4" />
                        <AlertTitle>Este campo é obrigatório</AlertTitle>
                    </Alert>
                )}
            </Card>

            <div className="flex items-center space-x-2">
                <Checkbox id="aceitaTroca" {...form.register('acceptExchange')} />
                <Label htmlFor="aceitaTroca">Aceita troca</Label>
            </div>

            {/* <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">Preços de referência</p>

                <div className="flex items-center justify-between border rounded-md px-4 py-2 pl-2">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-blue-500 text-white rounded-lg flex items-center justify-center">
                                F
                            </div>
                        <span className="text-sm">Tabela FIPE</span>
                    </div>
                    <span className="font-semibold">R$ 11.067</span>
                </div>

                <div className="flex items-center justify-between border rounded-md px-4 py-2 pl-2">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center">
                            <Heart className="w-5 h-5 text-white fill-current" />
                        </div>
                        <span className="text-sm">Média no portal</span>
                    </div>
                    <span className="font-semibold">R$ 0</span>
                </div>
            </div> */}
        </div>
    )
}

'use client'

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Bike, Car, ChevronLeft, Upload } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import BrandSelect from "./(components)/brand-select";
import ModelSelect from "./(components)/model-select";
import { FormInput } from "@/components/form-components/form-input";
import VersionSelect from "./(components)/version-select";
import { VehiclePrice } from "./(components)/vehicle-price";
import { VahicleMileage } from "./(components)/vehicle-mileage";
import OpcionalsSelect from "./(components)/opcionals-select";
import DifferencesSelect from "./(components)/differences-select";
import { FormTextarea } from "@/components/form-components/form-textarea";
import { useVehicles } from "@/providers/vehicles-provider";
import { api } from "@/lib/service";

const cores = [
    { name: 'Branca', color: '#FFFFFF' },
    { name: 'Bege', color: '#F5F5DC' },
    { name: 'Amarela', color: '#FFFF00' },
    { name: 'Dourada', color: '#FFD700' },
    { name: 'Laranja', color: '#FFA500' },
    { name: 'Vermelha', color: '#FF0000' },
    { name: 'Rosa', color: '#FFC0CB' },
    { name: 'Bronze', color: '#CD7F32' },
    { name: 'Marrom', color: '#8B4513' },
    { name: 'Verde', color: '#008000' },
    { name: 'Azul', color: '#0000FF' },
    { name: 'Roxa', color: '#800080' },
    { name: 'Preta', color: '#000000' },
    { name: 'Cinza', color: '#808080' },
    { name: 'Prata', color: '#C0C0C0' },
];

export default function Page() {
    const {brand, model, version, form} = useVehicles();
    const type = form.watch('type')
    const fuelType = form.watch('fuelType')
    const typeExchange = form.watch('typeExchange')
    const color = form.watch('color')
    const searchParams = useSearchParams();
    const router = useRouter();
    const stepQuery = searchParams.get('step');
    const [step, setStep] = useState(stepQuery ? Number(stepQuery) : 1);

    const updateQueryParam = (key: string, value: string) => {
        const params = new URLSearchParams(searchParams.toString())
        params.set(key, value)

        router.push(`?${params.toString()}`)
    }

    const onNextStep = async () => {
        if (step < 14) {
            setStep(step + 1);
            updateQueryParam('step', (step + 1).toString());
        } else {
            const {mileage,acceptExchange, ...rest} = form.getValues();
            await api.post('vehicles', {
                ...rest,
                mileage: Number(mileage.toString()?.replace(/\D/g, '')),
                acceptExchange: acceptExchange.toString() == 'on',
            });
            console.log(form.getValues());
        }
    }

    const onPrevStep = () => {
        if (step > 1) {
            setStep(step - 1);
            updateQueryParam('step', (step - 1).toString());
        } else {
            router.push('/anuncie')
        }
    }

    return (
        <div className="h-screen flex flex-col">
            <header className="px-8 py-4 border-b flex justify-between items-center">
                <div className="flex gap-2 items-center">
                    <Button variant={'outline'} size={"icon"} onClick={() => router.push('/anuncie')}><ChevronLeft /></Button>
                    <span className="font-semibold">Cadastrar Veículo</span>
                </div>
                <div className="flex gap-1">
                    <div className="w-2 h-2 rounded-sm bg-red-500"></div>
                    <div className="w-2 h-2 rounded-sm bg-gray-200"></div>
                    <div className="w-2 h-2 rounded-sm bg-gray-200"></div>
                    <div className="w-2 h-2 rounded-sm bg-gray-200"></div>
                </div>
            </header>
            <FormProvider {...form}>
                {step == 1 &&
                    <section className="container max-w-5xl mx-auto px-4 py-16 flex-1 flex items-center gap-8">
                        <div className="flex-1 flex flex-col justify-center items-start gap-4">
                            <h1 className="text-4xl font-semibold">Sobre o veículo</h1>
                            <p>Vamos começar cadastrando todos os dados essenciais do veículo que você quer anunciar.</p>
                        </div>
                        <div className="flex-1 flex flex-col items-center gap-4">
                            <Label>Primeiramente, o que você deseja anunciar?</Label>
                            <div className="w-xs grid grid-cols-2 gap-2">
                                <div className={`flex flex-col items-center justify-center p-8 border rounded-lg cursor-pointer ${type == 'carro' && 'bg-red-50 border-red-500 text-red-500 font-semibold'}`} onClick={() => form.setValue('type', 'carro')}>
                                    <Car />
                                    Carro
                                </div>
                                <div className={`flex flex-col items-center justify-center p-8 border rounded-lg cursor-pointer ${type == 'moto' && 'bg-red-50 border-red-500 text-red-500 font-semibold'}`} onClick={() => form.setValue('type', 'moto')}>
                                    <Bike />
                                    Moto
                                </div>
                            </div>
                        </div>
                    </section>
                }
                {step == 2 &&
                    <section className="container max-w-5xl mx-auto px-4 py-16 flex-1 flex items-center gap-8">
                        <div className="flex-1 flex flex-col justify-center items-start gap-4">
                            <h1 className="text-4xl font-semibold">Selecione a marca do seu carro</h1>
                        </div>
                        <div className="flex-1 flex flex-col items-center gap-4">
                            <BrandSelect />
                        </div>
                    </section>
                }
                {step == 3 &&
                    <section className="container max-w-5xl mx-auto px-4 py-16 flex-1 flex items-center gap-8">
                        <div className="flex-1 flex flex-col justify-center items-start gap-4">
                            <h1 className="text-4xl font-semibold">Selecione o modelo do seu {brand?.name}</h1>
                        </div>
                        <div className="flex-1 flex flex-col items-center gap-4">
                            <ModelSelect />
                        </div>
                    </section>
                }
                {step == 4 &&
                    <section className="container max-w-5xl mx-auto px-4 py-16 flex-1 flex items-center gap-8">
                        <div className="flex-1 flex flex-col justify-center items-start gap-4">
                            <h1 className="text-4xl font-semibold">Selecione o ano do seu {brand?.name} {model?.name}</h1>
                        </div>
                        <div className="flex-1 flex items-start gap-4">
                            <FormInput control={form.control} label="De fabricação" placeholder="Ex.: 2000" {...form.register('yearManufacture')} />
                            <FormInput control={form.control} label="De modelo" placeholder="Ex.: 2001" {...form.register('yearModel')} />
                        </div>
                    </section>
                }
                {step == 5 &&
                    <section className="container max-w-5xl mx-auto px-4 py-16 flex-1 flex items-center gap-8">
                        <div className="flex-1 flex flex-col justify-center items-start gap-4">
                            <h1 className="text-4xl font-semibold">Selecione a versão do seu {brand?.name} {model?.name}</h1>
                        </div>
                        <div className="flex-1 flex items-start gap-4">
                            <VersionSelect />
                        </div>
                    </section>
                }
                {step == 6 &&
                    <section className="container max-w-5xl mx-auto px-4 py-16 flex-1 flex items-center gap-8">
                        <div className="flex-1 flex flex-col justify-center items-start gap-4">
                            <h1 className="text-4xl font-semibold">Por quanto você quer vender?</h1>
                            <p>Fique tranquilo, você poderá alterar o valor após publicar o anúncio também.</p>
                        </div>
                        <div className="flex-1 flex items-start gap-4">
                            <VehiclePrice />
                        </div>
                    </section>
                }
                {step == 7 &&
                    <section className="container max-w-5xl mx-auto px-4 py-16 flex-1 flex items-center gap-8">
                        <div className="flex-1 flex flex-col justify-center items-start gap-4">
                            <h1 className="text-4xl font-semibold">Selecione o câmbio e combustível.</h1>
                        </div>
                        <div className="flex-1 flex flex-col gap-8">
                            <div className="flex flex-col items-center gap-4">
                                <Label>Qual tipo de câmbio?</Label>
                                <div className="flex justify-center flex-wrap gap-2">
                                    {['Automático', 'Mecânico'].map((e, index) => <div key={index} className={`flex flex-col items-center justify-center px-8 py-2 border rounded-lg cursor-pointer ${typeExchange == e ? 'bg-red-50 border-red-500 text-red-500 font-semibold' : 'hover:border-black transition-all hover:shadow'}`} onClick={() => form.setValue('typeExchange', e)}>
                                        {e}
                                    </div>)}
                                </div>
                            </div>
                            <div className="flex flex-col items-center gap-4">
                                <Label>Qual tipo de combustivel?</Label>
                                <div className="flex justify-center flex-wrap gap-2">
                                    {['Álcool', 'Gasolina', 'Diesel', 'Flex', 'Híbrido', 'Elétrico', 'GNV'].map((e, index) => <div key={index} className={`flex flex-col items-center justify-center px-8 py-2 border rounded-lg cursor-pointer ${fuelType == e ? 'bg-red-50 border-red-500 text-red-500 font-semibold' : 'hover:border-black transition-all hover:shadow'}`} onClick={() => form.setValue('fuelType', e)}>
                                        {e}
                                    </div>)}
                                </div>
                            </div>
                        </div>
                    </section>
                }
                {step == 8 &&
                    <section className="container max-w-5xl mx-auto px-4 py-16 flex-1 flex items-center gap-8">
                        <div className="flex-1 flex flex-col justify-center items-start gap-4">
                            <h1 className="text-4xl font-semibold">Qual é a cor do seu FIAT ARGO?</h1>
                            <p>Selecione corretamente para aumentar a visibilidade nos filtros.</p>
                        </div>
                        <div className="flex-1 flex flex-col gap-8">
                            <div className="grid grid-cols-4 gap-2">
                                {cores.map((item, index) => (
                                    <div key={index} onClick={() => form.setValue('color', item.name)} className={`flex flex-col items-center justify-center px-8 py-2 border rounded-lg cursor-pointer ${color == item.name ? 'bg-red-50 border-red-500 text-red-500 font-semibold' : 'hover:border-black transition-all hover:shadow'}`}>
                                        <div
                                            className="w-8 h-8 rounded-full border"
                                            style={{ backgroundColor: item.color }}
                                        ></div>
                                        <span className="text-xs">{item.name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>
                }
                {step == 9 &&
                    <section className="container max-w-5xl mx-auto px-4 py-16 flex-1 flex items-center gap-8">
                        <div className="flex-1 flex flex-col justify-center items-start gap-4">
                            <h1 className="text-4xl font-semibold">Qual é a quilometragem do seu FIAT ARGO?</h1>
                        </div>
                        <div className="flex-1 flex flex-col gap-8">
                            <VahicleMileage />
                        </div>
                    </section>
                }
                {step == 10 &&
                    <section className="container max-w-5xl mx-auto px-4 py-16 flex-1 flex items-center gap-8">
                        <div className="flex-1 flex flex-col justify-center items-start gap-4">
                            <h1 className="text-4xl font-semibold">Selecione os opcionais</h1>
                        </div>
                        <div className="flex-1 flex flex-col gap-8">
                            <OpcionalsSelect />
                        </div>
                    </section>
                }
                {step == 11 &&
                    <section className="container max-w-5xl mx-auto px-4 py-16 flex-1 flex items-center gap-8">
                        <div className="flex-1 flex flex-col justify-center items-start gap-4">
                            <h1 className="text-4xl font-semibold">Selecione os diferenciais</h1>
                        </div>
                        <div className="flex-1 flex flex-col gap-8">
                            <DifferencesSelect />
                        </div>
                    </section>
                }
                {step == 12 &&
                    <section className="container max-w-5xl mx-auto px-4 py-16 flex-1 flex items-center gap-8">
                        <div className="flex-1 flex flex-col justify-center items-start gap-4">
                            <h1 className="text-4xl font-semibold">Titulo do anúncio</h1>
                            <p>Títulos curtos funcionam melhor. Não se preocupe, você poderá fazer alterações depois.</p>
                        </div>
                        <div className="flex-1 flex flex-col items-start gap-4 w-full">
                            <FormTextarea
                                control={form.control} placeholder="Ex: Apartamento em excelente estado em região nobre." {...form.register('title')}
                            />
                        </div>
                    </section>
                }
                {step == 13 &&
                    <section className="container max-w-5xl mx-auto px-4 py-16 flex-1 flex items-center gap-8">
                        <div className="flex-1 flex flex-col justify-center items-start gap-4">
                            <h1 className="text-4xl font-semibold">Descrição do anúncio</h1>
                            <p>Detalhe o que seu imóvel tem de melhor e diferencial dos outros, não inclua telefones, emails ou links.</p>
                        </div>
                        <div className="flex-1 flex flex-col items-start gap-4 w-full">
                            <FormTextarea
                                control={form.control} placeholder="Ex: Apartamento em excelente estado em região nobre." {...form.register('description')}
                            />
                        </div>
                    </section>
                }
                {step == 14 &&
                    <section className="container max-w-5xl mx-auto px-4 py-16 flex-1 flex items-center gap-8">
                        <div className="flex-1 flex flex-col justify-center items-start gap-4">
                            <h1 className="text-4xl font-semibold">Carregar Fotos</h1>
                            <p>As fotos são a primeira impressão, então é importante que sejam atraentes e apresentem a propriedade de forma positiva.</p>
                            <Button className="h-12 w-full"><Upload /> Carregar fotos</Button>
                            <span className="text-sm">Formatos aceitos: jpg, png<br />Tamanho max. 5mb</span>
                        </div>
                        <div className="flex-1 flex flex-col items-start gap-4 w-full">
                        </div>
                    </section>
                }
            </FormProvider>
            <footer className="px-8 py-4 border-t">
                <div className="container max-w-6xl mx-auto flex justify-between items-center">
                    <Button variant={'ghost'} className="h-12" onClick={onPrevStep}><ArrowLeft /> Voltar</Button>
                    <Button className="h-12" onClick={onNextStep}>Avançar</Button>
                </div>
            </footer>
        </div>
    )
}
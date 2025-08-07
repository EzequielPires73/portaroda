'use client'

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { categoriesProperties } from "@/lib/categories-properties";
import { ArrowLeft, Bath, BedDouble, Car, ChevronLeft, Minus, PawPrint, Plus, Toilet, Upload } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import PrivateAreasSelect from "./(components)/private-areas-select";
import CommonAreasSelect from "./(components)/common-areas-select";
import { FormInput } from "@/components/form-components/form-input";
import { FormProvider, useForm } from "react-hook-form";
import { FormInputPrice } from "@/components/form-components/form-input-price";
import { Checkbox } from "@/components/ui/checkbox";
import { FormSelect } from "@/components/form-components/form-select";
import { FormTextarea } from "@/components/form-components/form-textarea";

export default function Page() {
    const form = useForm();
    const searchParams = useSearchParams();
    const router = useRouter();
    const stepQuery = searchParams.get('step');
    const [type, setType] = useState('alugar');
    const [step, setStep] = useState(stepQuery ? Number(stepQuery) : 1);
    const [selectedProperty, setSelectedProperty] = useState<string | null>(null);

    const updateQueryParam = (key: string, value: string) => {
        const params = new URLSearchParams(searchParams.toString())
        params.set(key, value)

        router.push(`?${params.toString()}`)
    }

    const onNextStep = () => {
        if (step < 11) {
            setStep(step + 1);
            updateQueryParam('step', (step + 1).toString());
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
                    <span className="font-semibold">Cadastrar Imóvel</span>
                </div>
                <div className="flex gap-1">
                    <div className="w-2 h-2 rounded-sm bg-red-500"></div>
                    <div className="w-2 h-2 rounded-sm bg-gray-200"></div>
                    <div className="w-2 h-2 rounded-sm bg-gray-200"></div>
                    <div className="w-2 h-2 rounded-sm bg-gray-200"></div>
                </div>
            </header>
            <FormProvider {...form}>
                {step == 1 && <section className="container max-w-5xl mx-auto py-16 flex-1 flex items-center gap-8">
                    <div className="flex-1 flex flex-col justify-center items-start gap-4">
                        <h1 className="text-4xl font-semibold">Vamos começar!</h1>
                        <p>Nas próximas etapas, perguntaremos que tipo de propriedade você deseja anunciar, planos, detalhes e valores desejados</p>
                    </div>
                    <div className="flex-1 flex flex-col items-center gap-4">
                        <Label>Primeiramente, o que você quer fazer?</Label>
                        <div className="w-xs grid grid-cols-2 gap-2">
                            <div className={`flex items-center justify-center p-8 border rounded-lg cursor-pointer ${type == 'alugar' && 'bg-red-50 border-red-500 text-red-500'}`} onClick={() => setType('alugar')}>Alugar</div>
                            <div className={`flex items-center justify-center p-8 border rounded-lg cursor-pointer ${type == 'vender' && 'bg-red-50 border-red-500 text-red-500'}`} onClick={() => setType('vender')}>Vender</div>
                        </div>
                    </div>
                </section>
                }
                {step == 2 &&
                    <section className="container max-w-5xl mx-auto py-8 flex-1 flex flex-col items-center gap-8">
                        <h1 className="text-4xl font-semibold">Qual tipo de imóvel você quer alugar?</h1>
                        <div className="w-full flex flex-col gap-4">
                            <Label>Residencial</Label>
                            <div className="w-full grid grid-cols-5 gap-2">
                                {categoriesProperties.map((item, index) =>
                                    <div key={index} onClick={() => setSelectedProperty(item.name)} className={`flex-col gap-2 border rounded-2xl flex items-center justify-start px-4 py-8 hover:shadow-md transition-all cursor-pointer bg-gray-100 ${item.name == selectedProperty && 'border-red-500 font-medium bg-red-50 text-red-500'}`}>
                                        <item.icon />
                                        <span className="text-center text-xs">{item.name}</span>
                                    </div>)}
                            </div>
                        </div>
                    </section>
                }
                {step == 3 && <section className="container max-w-5xl mx-auto py-16 flex-1 flex items-center gap-8">
                    <div className="flex-1 flex flex-col justify-center items-start gap-4">
                        <h1 className="text-4xl font-semibold">Informações do imóvel </h1>
                        <p>Preencha corretamente a quantidade para melhorar seu desempenho nas buscas.</p>
                    </div>
                    <div className="flex-1 flex flex-col items-center gap-4">
                        <div className="flex items-center justify-between w-full max-w-sm py-4 border-y px-4">
                            <div className="flex gap-2 items-center">
                                <BedDouble />
                                <Label>Quartos</Label>
                            </div>
                            <div className="flex gap-2">
                                <Button size={'icon'} variant={'outline'} className={'h-12 w-12'}><Minus /></Button>
                                <Input className="w-12" placeholder="0" />
                                <Button size={'icon'} variant={'outline'} className={'h-12 w-12'}><Plus /></Button>
                            </div>
                        </div>
                        <div className="flex items-center justify-between w-full max-w-sm py-4 border-b px-4">
                            <div className="flex gap-2 items-center">
                                <Bath />
                                <Label>Suítes</Label>
                            </div>
                            <div className="flex gap-2">
                                <Button size={'icon'} variant={'outline'} className={'h-12 w-12'}><Minus /></Button>
                                <Input className="w-12" placeholder="0" />
                                <Button size={'icon'} variant={'outline'} className={'h-12 w-12'}><Plus /></Button>
                            </div>
                        </div>
                        <div className="flex items-center justify-between w-full max-w-sm py-4 border-b px-4">
                            <div className="flex gap-2 items-center">
                                <Toilet />
                                <Label>Banheiros</Label>
                            </div>
                            <div className="flex gap-2">
                                <Button size={'icon'} variant={'outline'} className={'h-12 w-12'}><Minus /></Button>
                                <Input className="w-12" placeholder="0" />
                                <Button size={'icon'} variant={'outline'} className={'h-12 w-12'}><Plus /></Button>
                            </div>
                        </div>
                        <div className="flex items-center justify-between w-full max-w-sm py-4 border-b px-4">
                            <div className="flex gap-2 items-center">
                                <Car />
                                <Label>Garagens</Label>
                            </div>
                            <div className="flex gap-2">
                                <Button size={'icon'} variant={'outline'} className={'h-12 w-12'}><Minus /></Button>
                                <Input className="w-12" placeholder="0" />
                                <Button size={'icon'} variant={'outline'} className={'h-12 w-12'}><Plus /></Button>
                            </div>
                        </div>
                        <div className="flex items-center justify-between w-full max-w-sm py-4 border-b px-4">
                            <div className="flex gap-2 items-center">
                                <PawPrint />
                                <Label>Aceita Pets</Label>
                            </div>
                            <Switch />
                        </div>
                    </div>
                </section>
                }
                {step == 4 &&
                    <section className="container max-w-5xl mx-auto py-16 flex-1 flex items-center gap-8">
                        <div className="flex-1 flex flex-col justify-center items-start gap-4">
                            <h1 className="text-4xl font-semibold">Área privativa</h1>
                            <p>Os itens da áreas privativa são de uso exclusivo do proprietário do imóvel, que pode incluir varandas, jardins, entre outros.</p>
                        </div>
                        <div className="flex-1 flex flex-col items-center gap-4">
                            <PrivateAreasSelect />
                        </div>
                    </section>
                }
                {step == 5 &&
                    <section className="container max-w-5xl mx-auto py-16 flex-1 flex items-center gap-8">
                        <div className="flex-1 flex flex-col justify-center items-start gap-4">
                            <h1 className="text-4xl font-semibold">Área comum</h1>
                            <p>Os itens da áreas comum são de uso de todos do condomínio, que pode incluir piscinas, playground, entre outros.</p>
                        </div>
                        <div className="flex-1 flex flex-col items-center gap-4">
                            <CommonAreasSelect />
                        </div>
                    </section>
                }
                {step == 6 &&
                    <section className="container max-w-5xl mx-auto py-16 flex-1 flex items-center gap-8">
                        <div className="flex-1 flex flex-col justify-center items-start gap-4">
                            <h1 className="text-4xl font-semibold">Tamanho do imóvel</h1>
                            <p>A área útil é considerado tudo o que é privativo do proprietário do imóvel, pode incluir garagens.</p>
                            <p>Já a área total é considerado tudo o que de uso comum do condomínio, como piscina, playground.</p>
                        </div>
                        <div className="flex-1 flex items-start gap-4">
                            <FormInput control={form.control} label="Área útil" {...form.register('usableArea')} />
                            <FormInput control={form.control} label="Área útil" {...form.register('totalArea')} />
                        </div>
                    </section>
                }
                {step == 7 &&
                    <section className="container max-w-5xl mx-auto py-16 flex-1 flex items-center gap-8">
                        <div className="flex-1 flex flex-col justify-center items-start gap-4">
                            <h1 className="text-4xl font-semibold">Por quanto você quer alugar seu Apartamento?</h1>
                            <p>Fique tranquilo, você pode alterar o valor a qualquer momento.</p>
                        </div>
                        <div className="flex-1 flex flex-col items-start gap-4">
                            <FormInputPrice control={form.control} label="Valor do aluguel " {...form.register('usableArea')} />
                            <div className="flex gap-4 w-full">
                                <div className="flex flex-col gap-2 w-full">
                                    <FormInputPrice control={form.control} label="Condomínio" {...form.register('usableArea')} />
                                    <Checkbox label="Isento" />
                                </div>
                                <div className="flex flex-col gap-2 w-full">
                                    <FormInputPrice control={form.control} label="IPTU" {...form.register('usableArea')} />
                                    <Checkbox label="Isento" />
                                </div>
                            </div>
                        </div>
                    </section>
                }
                {step == 8 &&
                    <section className="container max-w-5xl mx-auto py-16 flex-1 flex items-center gap-8">
                        <div className="flex-1 flex flex-col justify-center items-start gap-4">
                            <h1 className="text-4xl font-semibold">Endereço do imóvel</h1>
                            <p>Preencha corretamente para melhores resultados nas buscas.</p>
                        </div>
                        <div className="flex-1 flex flex-col items-start gap-4">
                            <div className="border rounded-lg p-8 flex flex-col gap-4 w-full">
                                <FormInput control={form.control} label="CEP" placeholder="Ex.: 00000-000" {...form.register('cep')} />
                                <div className="text-sm">Não sabe o CEP de cabeça? <a href="" className="font-semibold text-red-800">Consulte o endereço nos Correios</a></div>
                            </div>
                            <div className="h-12 border rounded-lg px-8 flex items-center justify-between gap-4 w-full">
                                <Label>Exibir endereço</Label>
                                <Switch />
                            </div>
                            <div className="w-full flex gap-4">
                                <FormSelect control={form.control} label="Estado" placeholder="Selecione um estado" items={[]} {...form.register('city')} />
                                <FormSelect control={form.control} label="Cidade" placeholder="Selecione uma cidade" items={[]} {...form.register('city')} />
                            </div>
                            <div className="w-full flex gap-4">
                                <FormInput control={form.control} label="Bairro" placeholder="Insira o nome do bairro" {...form.register('cep')} />
                                <FormInput control={form.control} label="Número" placeholder="Insira um número" {...form.register('cep')} />
                            </div>
                            <FormInput control={form.control} label="Endereço" placeholder="Insira o endereço" {...form.register('cep')} />
                            <FormInput control={form.control} label="Complemento" placeholder="Insira o complemento" {...form.register('cep')} />
                        </div>
                    </section>
                }
                {step == 9 &&
                    <section className="container max-w-5xl mx-auto py-16 flex-1 flex items-center gap-8">
                        <div className="flex-1 flex flex-col justify-center items-start gap-4">
                            <h1 className="text-4xl font-semibold">Titulo do anúncio</h1>
                            <p>Títulos curtos funcionam melhor. Não se preocupe, você poderá fazer alterações depois.</p>
                        </div>
                        <div className="flex-1 flex flex-col items-start gap-4 w-full">
                            <FormTextarea
                                control={form.control} placeholder="Ex: Apartamento em excelente estado em região nobre." {...form.register('cep')}
                            />
                        </div>
                    </section>
                }
                {step == 10 &&
                    <section className="container max-w-5xl mx-auto py-16 flex-1 flex items-center gap-8">
                        <div className="flex-1 flex flex-col justify-center items-start gap-4">
                            <h1 className="text-4xl font-semibold">Descrição do anúncio</h1>
                            <p>Detalhe o que seu imóvel tem de melhor e diferencial dos outros, não inclua telefones, emails ou links.</p>
                        </div>
                        <div className="flex-1 flex flex-col items-start gap-4 w-full">
                            <FormTextarea
                                control={form.control} placeholder="Ex: Apartamento em excelente estado em região nobre." {...form.register('cep')}
                            />
                        </div>
                    </section>
                }
                {step == 11 &&
                    <section className="container max-w-5xl mx-auto py-16 flex-1 flex items-center gap-8">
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
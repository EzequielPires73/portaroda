'use client'

import { api } from "@/lib/service";
import { Brand } from "@/models/brand";
import { CreateVehicle } from "@/models/create-vehicle";
import { Model } from "@/models/model";
import { Version } from "@/models/version";
import { useRouter, useSearchParams } from "next/navigation";
import React, { createContext, useContext, useEffect, useState } from "react";
import { FormProvider, useForm, UseFormReturn } from "react-hook-form";

interface VehiclesProps {
    brands: Brand[];
    models: Model[];
    versions: Version[];

    brand?: Brand;
    model?: Model;
    version?: Version;

    form: UseFormReturn<CreateVehicle, any, CreateVehicle>
    updateQueryParam: (key: string, value: string) => void,
    findBrands: () => Promise<void>,
    findModels: () => Promise<void>,
    findVersions: () => Promise<void>,
}

export const VehiclesContext = createContext({} as VehiclesProps);

export const VehiclesProvider = ({ children }: { children: React.ReactNode }) => {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [brands, setBrands] = useState<Brand[]>([]);
    const [models, setModels] = useState<Model[]>([]);
    const [versions, setVersions] = useState<Version[]>([]);
    const form = useForm<CreateVehicle>({
        defaultValues: {
            optional: [],
            differences: [],
        }
    });

    const brandId = form.watch('brandId');
    const modelId = form.watch('modelId');
    const versionId = form.watch('versionId');

    const updateQueryParam = (key: string, value?: string) => {
        const params = new URLSearchParams(searchParams.toString())
        value ? params.set(key, value) : params.delete(key)

        router.push(`?${params.toString()}`)
    }

    const findBrands = async () => {
        const { results } = await api.get('vehicles-brands').then(res => res.data);
        const brand = searchParams.get('brand');
        form.setValue('brandId', brand);
        setBrands(results);
    }

    const findModels = async () => {
        const brand = brandId ?? searchParams.get('brand');
        const { results } = await api.get(`vehicles-brands/${brand}/models`).then(res => res.data);
        const model = searchParams.get('model');
        form.setValue('modelId', model);
        setModels(results);
    }

    const findVersions = async () => {
        const brand = brandId ?? searchParams.get('brand');
        const model = modelId ?? searchParams.get('model');
        const { results } = await api.get(`vehicles-brands/${brand}/models/${model}/versions`).then(res => res.data);
        const version = results.find(item => item.id.toString() == searchParams.get('version'));
        version ? form.setValue('versionId', version && Number(version.id)) : updateQueryParam('version');
        setVersions(results);
    }

    useEffect(() => {
        brandId && updateQueryParam('brand', brandId);
        brandId && findModels();
    }, [brandId])

    useEffect(() => {
        modelId && updateQueryParam('model', modelId);
        modelId && findVersions();
    }, [modelId])

    useEffect(() => {
        versionId && updateQueryParam('version', versionId.toString());
    }, [versionId])

    useEffect(() => {
        findBrands();
    }, [])

    return (
        <VehiclesContext.Provider value={{
            form,
            models,
            brands,
            versions,
            brand: brandId && brands && brands.find(i => i.id == +brandId),
            model: modelId && models && models.find(i => i.id == +modelId),
            version: versionId && versions && versions.find(i => i.id == +versionId),
            findBrands,
            findModels,
            findVersions,
            updateQueryParam,
        }}>
            <FormProvider {...form}>
                {children}
            </FormProvider>
        </VehiclesContext.Provider>
    )
}

export const useVehicles = () => useContext(VehiclesContext);



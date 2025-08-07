import { VehiclesProvider } from "@/providers/vehicles-provider";

export default function Layout({children}: {children: React.ReactNode}) {
    return (
        <VehiclesProvider>{children}</VehiclesProvider>
    )
}
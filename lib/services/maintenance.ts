import {baseFetch} from "@/lib/base-fetch";
import {IMaintenanceStatus} from "@/types/maintenance-status";

export class MaintenanceService {
    public async getMaintenanceStatus() {
        return await baseFetch<IMaintenanceStatus>('maintenance');
    }
}

export const maintenanceService = new MaintenanceService();
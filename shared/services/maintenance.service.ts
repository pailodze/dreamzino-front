import {baseFetch} from "@/shared/api/base/base-fetch";
import {IMaintenanceStatus} from "@/shared/types/interfaces/maintenance-status.interface";

export class MaintenanceService {
    public async getMaintenanceStatus() {
        return await baseFetch<IMaintenanceStatus>('maintenance');
    }
}

export const maintenanceService = new MaintenanceService();
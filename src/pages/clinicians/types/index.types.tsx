import { ClinicalDto } from "../dtos/Clinical.dto";

export enum ClientStatus {
  ACTIVE = "Active",
  INACTIVE = "Inactive",
  BLOCKED = "Blocked",
}
export interface StatusChangeModalProps {
  isOpen: boolean;
  onClose: () => void;
  clinician: ClinicalDto | null;
  onConfirm: (params: {
    _id: string;
    status: ClientStatus;
    reason_to_inactive?: string;
  }) => void;
  targetStatus: ClientStatus;
}

export interface ClinicianFilter {
  search?: string;
  status?: ClientStatus;
  start_date?: string;
  end_date?: string;
}

export interface ClientTableProps {
    navigate: any;
    clinicians: ClinicalDto[];
    onStatusChange: (clinician: ClinicalDto, newStatus: ClientStatus) => void;
  }
'use client';

import { useEffect } from 'react';
import { ContractStatus, ContractStatusDisplay } from '@/types';

interface StatusFilterProps {
  selectedStatuses: ContractStatus[];
  onChange: (statuses: ContractStatus[]) => void;
}

const ALL_STATUSES = [
  ContractStatus.BEFORE_START,
  ContractStatus.IN_PROGRESS,
  ContractStatus.CANCELLED,
  ContractStatus.ENDED,
];

export default function StatusFilter({ selectedStatuses, onChange }: StatusFilterProps) {
  const isAllSelected = selectedStatuses.length === ALL_STATUSES.length;

  const handleAllChange = (checked: boolean) => {
    if (checked) {
      onChange([...ALL_STATUSES]);
    } else {
      onChange([]);
    }
  };

  const handleStatusChange = (status: ContractStatus, checked: boolean) => {
    let newStatuses: ContractStatus[];
    if (checked) {
      newStatuses = [...selectedStatuses, status];
    } else {
      newStatuses = selectedStatuses.filter((s) => s !== status);
    }
    
    onChange(newStatuses);
  };

  // 모든 상태가 선택되면 전체 자동 선택, 모든 상태가 해제되면 전체 해제
  // 이 로직은 isAllSelected에서 자동으로 처리됨 (checked 속성으로)

  return (
    <div className="space-y-2">
      <label className="flex items-center space-x-2">
        <input
          type="checkbox"
          checked={isAllSelected}
          onChange={(e) => handleAllChange(e.target.checked)}
          className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
        />
        <span className="text-sm font-medium text-gray-900">전체</span>
      </label>
      {ALL_STATUSES.map((status) => (
        <label key={status} className="flex items-center space-x-2">
          <input
            type="checkbox"
            checked={selectedStatuses.includes(status)}
            onChange={(e) => handleStatusChange(status, e.target.checked)}
            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
          />
          <span className="text-sm text-gray-900">{ContractStatusDisplay[status]}</span>
        </label>
      ))}
    </div>
  );
}


// @ts-ignore;
import React from 'react';

const overviewItems = [{
  key: 'customers',
  label: '客户'
}, {
  key: 'leads',
  label: '线索'
}, {
  key: 'appointments',
  label: '试驾'
}, {
  key: 'smallDeposit',
  label: '小订'
}, {
  key: 'bigDeposit',
  label: '大定'
}, {
  key: 'defeated',
  label: '战败'
}];
export function OverviewCard({
  data
}) {
  return <div className="grid grid-cols-3 gap-4">
      {overviewItems.map(item => {
      const value = data?.[item.key] ?? 0;
      return <div key={item.key} className="flex flex-col items-center justify-center space-y-1 py-2">
            <span className="text-2xl font-bold text-gray-900">{value}</span>
            <span className="text-xs text-gray-600">{item.label}</span>
          </div>;
    })}
    </div>;
}
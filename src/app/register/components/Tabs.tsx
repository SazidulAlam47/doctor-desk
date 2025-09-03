'use client';

import { Dispatch, SetStateAction } from 'react';
import Button from '@/components/Button';
import { cn } from '@/utils/cn';

type TabsProps = {
    activeTab: 'PATIENT' | 'DOCTOR';
    setActiveTab: Dispatch<SetStateAction<'PATIENT' | 'DOCTOR'>>;
};

const Tabs = ({ activeTab, setActiveTab }: TabsProps) => {
    return (
        <div className="flex rounded-lg border bg-white p-1">
            <Button
                type="button"
                onClick={() => setActiveTab('PATIENT')}
                className={cn(
                    'flex-1 rounded-md px-4 py-2 text-sm font-medium',
                    {
                        'bg-blue-600 text-white': activeTab === 'PATIENT',
                        'bg-transparent text-gray-700 hover:bg-gray-100':
                            activeTab !== 'PATIENT',
                    },
                )}
            >
                Patient
            </Button>
            <Button
                type="button"
                onClick={() => setActiveTab('DOCTOR')}
                className={cn(
                    'flex-1 rounded-md px-4 py-2 text-sm font-medium',
                    {
                        'bg-blue-600 text-white': activeTab !== 'PATIENT',
                        'bg-transparent text-gray-700 hover:bg-gray-100':
                            activeTab === 'PATIENT',
                    },
                )}
            >
                Doctor
            </Button>
        </div>
    );
};

export default Tabs;

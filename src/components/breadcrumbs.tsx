import React from 'react';
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';

type BreadcrumbItem = {
    label: string;
    href: string;
    isCurrent?: boolean;
};

type BreadcrumbsProps = {
    items: BreadcrumbItem[];
    textColor?: string;
};

const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items, textColor = "customSlate" }) => (
    <Breadcrumb>
        <BreadcrumbList className={`text-${textColor} font-inter text-xl`}>
            {items.map((item, index) => (
                <BreadcrumbItem key={index}>
                    {item.isCurrent ? (
                        <span>{item.label}</span>
                    ) : (
                        <BreadcrumbLink className='hover:text-gray-600' href={item.href}>{item.label}</BreadcrumbLink>
                    )}
                    {index < items.length - 1 && <BreadcrumbSeparator>/</BreadcrumbSeparator>}
                </BreadcrumbItem>
            ))}
        </BreadcrumbList>
    </Breadcrumb>
);

export default Breadcrumbs;


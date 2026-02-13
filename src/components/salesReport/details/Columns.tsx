import { ColumnDef } from '@tanstack/react-table';
import { Reports } from '@/types';

const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
];

// Function to extract month name from date
const getMonthName = (dateString: string) => {
    const date = new Date(dateString);
    return monthNames[date.getUTCMonth()];
};

// Function to format the date
const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Add leading zero
    const day = String(date.getDate()).padStart(2, '0'); // Add leading zero
    return `${year}/${month}/${day}`;
};

// Custom filter function for month
const monthFilterFn = (row: any, filterValue: string) => {
    const monthName = getMonthName(row.original.dateOfSale);
    return monthName.toLowerCase().includes(filterValue.toLowerCase());
};

export const columns: ColumnDef<Reports>[] = [
    {
        accessorKey: 'year',
        header: 'Year',
        filterFn: 'includesString',
    },
    {
        accessorKey: 'customer.firstName',
        header: 'Customer Name',
        filterFn: 'includesString',
    },
    {
        accessorKey: 'quarter',
        header: 'Quarter',
        filterFn: 'includesString',
    },
    {
        accessorKey: 'month',
        header: 'Month',
        cell: ({ row }) => getMonthName(row.original.dateOfSale),
        filterFn: monthFilterFn, // Use custom filter function
    },
    {
        accessorKey: 'dateOfSale',
        header: 'Date of Sale',
        cell: ({ row }) => formatDate(row.original.dateOfSale),
        filterFn: 'includesString',
    },
    {
        accessorKey: 'saleAmount',
        header: 'Sales Amount',
        filterFn: 'includesString',
    },
    {
        accessorKey: 'description',
        header: 'Description',
        filterFn: 'includesString',
    },
];

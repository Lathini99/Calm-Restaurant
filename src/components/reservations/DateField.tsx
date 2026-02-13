import { UseFormRegister, UseFormSetValue } from 'react-hook-form';
import { Calendar } from '@/components/ui/calendar';
import { useEffect, useState } from 'react';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Button } from '../ui/button';
//import { cn, formatTimestamp } from '@/lib/utils';
import { CalendarIcon } from 'lucide-react';
// import { Input } from "../ui/input";

interface DateFieldProps {
  id: string;
  register: UseFormRegister<any>;
  setValue: UseFormSetValue<any>;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export function DateField({
  id,
  register,
  setValue,
  value: externalValue,
  onChange,
}: DateFieldProps) {
  const [date, setDate] = useState<Date | undefined>(
    externalValue ? new Date(externalValue) : new Date()
  );

  // Handle date selection
  const handleDateSelect = (selectedDate: Date | undefined) => {
    setDate(selectedDate);
    setValue(id, selectedDate?.toISOString());
  };

  // Sync with external value (if provided)
  useEffect(() => {
    if (externalValue) {
      setDate(new Date(externalValue));
      setValue(id, externalValue);
    }
  }, [externalValue, id, setValue]);

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant={'outline'}
          // className={cn(
          //   'w-full pl-3 text-left h-12 font-normal',
          //   !date && 'text-muted-foreground border-placeholderColor'
          // )}
        >
          <input
            type="text"
            id={id}
            //value={formatTimestamp(date?.toISOString() || '')} // Display the formatted date
            className="w-full border-none"
            {...register(id)}
            onChange={onChange} // Pass the onChange handler (if provided)
            readOnly
          />
          <CalendarIcon className="w-4 h-4 ml-auto opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="single"
          selected={date}
          onSelect={handleDateSelect}
          disabled={(date) => date < new Date('1900-01-01')}
          initialFocus
        />
      </PopoverContent>
    </Popover>
  );
}

import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Form, FormControl, FormField, FormItem } from '@/components/ui/form';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { zodResolver } from '@hookform/resolvers/zod';
import { format } from 'date-fns';
import { CalendarIcon } from 'lucide-react';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { toast } from 'react-toastify';

const FormSchema = z.object({
  date: z.date({
    required_error: 'Date is required.',
  }),
});

interface ToolBarCalendarFormProps {
  onDateChange: (date: Date | undefined) => void;
  clearDate: boolean;
}

export function ToolBarCalendarForm({

  onDateChange,
  clearDate,
}: ToolBarCalendarFormProps) {
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
  });
  useEffect(() => {
    if (clearDate) {
      form.reset({ date: undefined });
      onDateChange(undefined);
    }
  }, [clearDate, form, onDateChange]);
  function onSubmit(data: z.infer<typeof FormSchema>) {
    toast(JSON.stringify(data, null, 2));
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-8'>
        <FormField
          control={form.control}
          name='date'
          render={({ field }) => (
            <FormItem className='flex flex-col gap-2'>
              <Popover>
                <PopoverTrigger asChild>
                  <FormControl>
                    <Button
                      variant={'outline'}
                      className={cn(
                        'w-full pl-3 text-letext-customSlate py-4 flex flex-row items-center space-x-2 font-inter font-medium h-10',
                        !field.value && 'text-muted-foreground'
                      )}
                    >
                      <CalendarIcon className='ml-auto h-4 w-4 opacity-50 mr-2' />
                      {field.value ? (
                        format(field.value, 'PPP')
                      ) : (
                        <span>Date</span>
                      )}
                    </Button>
                  </FormControl>
                </PopoverTrigger>
                <PopoverContent className='w-auto p-0' align='start'>
                  <Calendar
                    mode='single'
                    selected={field.value}
                    onSelect={(date) => {
                      field.onChange(date);
                      onDateChange(date);
                    }}

                  />
                </PopoverContent>
              </Popover>
            </FormItem>
          )}
        />
      </form>
    </Form>
  );
}

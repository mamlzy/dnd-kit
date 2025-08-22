import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface MyCardContainerProps {
  children?: React.ReactNode;
  className?: string;
}
export default function MyCardContainer({
  children,
  className,
}: MyCardContainerProps) {
  return (
    <Card className={cn('h-48 w-48 border-t', className)}>
      <CardHeader>Drop here!</CardHeader>
      <CardContent className='border-t py-2'>{children}</CardContent>
    </Card>
  );
}

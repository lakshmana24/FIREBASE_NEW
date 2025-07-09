'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useRouter, usePathname } from 'next-intl/navigation';
import { useTransition } from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from './ui/label';

export function LanguageSwitcher() {
  const t = useTranslations('LanguageSwitcher');
  const [isPending, startTransition] = useTransition();
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const onSelectChange = (value: string) => {
    startTransition(() => {
      router.replace(pathname, { locale: value });
    });
  };

  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor="language-select">{t('label')}</Label>
      <Select
        defaultValue={locale}
        onValueChange={onSelectChange}
        disabled={isPending}
        name="language-select"
        id="language-select"
      >
        <SelectTrigger>
          <SelectValue placeholder={t('label')} />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="en">{t('en')}</SelectItem>
          <SelectItem value="ta">{t('ta')}</SelectItem>
          <SelectItem value="kn">{t('kn')}</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}

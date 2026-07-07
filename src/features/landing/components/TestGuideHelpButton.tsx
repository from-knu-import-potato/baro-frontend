import { Pill } from 'lucide-react';

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/shadcn/ui/dialog';

const TEST_GUIDE_OPTIONS = [
  {
    label: '내 계정 가입 가이드 보러가기',
    url: 'https://scientific-cough-752.notion.site/38e568bab820805ea0ffd2099f467014?source=copy_link',
  },
  {
    label: '테스트 계정 이용 가이드 보러가기',
    url: 'https://scientific-cough-752.notion.site/38e568bab82080dc87a1f46f4be106a7?source=copy_link',
  },
];

const TestGuideHelpButton = () => {
  return (
    <Dialog>
      <DialogTrigger
        render={
          <button
            aria-label="테스트 가이드 열기"
            className="fixed bottom-5 right-5 z-40 flex size-11 items-center justify-center rounded-full bg-baro-blue text-white shadow-md transition-colors hover:bg-baro-blue-dark"
          />
        }
      >
        <Pill className="size-5" strokeWidth={1.8} />
      </DialogTrigger>
      <DialogContent className="rounded-2xl p-6 sm:max-w-sm">
        <DialogHeader className="items-center gap-1.5 text-center">
          <DialogTitle className="text-lg font-bold">테스트 가이드를 보시겠습니까?</DialogTitle>
          <DialogDescription>원하시는 방식을 선택해 주세요.</DialogDescription>
        </DialogHeader>
        <div className="mt-2 flex flex-col gap-2.5">
          {TEST_GUIDE_OPTIONS.map(({ label, url }, index) => (
            <DialogClose
              key={url}
              render={<button type="button" />}
              onClick={() => window.open(url, '_blank', 'noopener,noreferrer')}
              className={
                index === 0
                  ? 'w-full whitespace-normal rounded-full border border-baro-blue px-4 py-3 text-center text-sm font-semibold leading-snug text-baro-blue transition-opacity hover:opacity-80'
                  : 'w-full whitespace-normal rounded-full bg-baro-blue px-4 py-3 text-center text-sm font-semibold leading-snug text-white shadow-sm transition-opacity hover:opacity-90'
              }
            >
              {label}
            </DialogClose>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default TestGuideHelpButton;

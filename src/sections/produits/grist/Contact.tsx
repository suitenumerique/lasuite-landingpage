import { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui-kit-v2/Button'
import { SupportPanel } from '@/components/support/SupportPanel'
import { useTranslations } from '@/locales/useTranslations'

export const Contact = () => {
  const t = useTranslations({ useFallback: true })
  const [open, setOpen] = useState(false)
  const buttonRef = useRef<HTMLDivElement>(null)

  return (
    <div id="contact" className="flex flex-col gap-4 md:gap-8 md:text-center">
      <h2 className="h2">{t('grist-landing.contact.title')}</h2>
      <p className="text-greyscale-600">
        {t('grist-landing.contact.description')}
      </p>
      <div ref={buttonRef} className="mx-auto w-full md:w-fit">
        <Button type="button" fullWidth onClick={() => setOpen(true)}>
          {t('grist-landing.contact.cta')}
        </Button>
      </div>
      <SupportPanel
        channel="grist"
        open={open}
        onClose={() => {
          setOpen(false)
          buttonRef.current?.querySelector('button')?.focus()
        }}
      />
    </div>
  )
}

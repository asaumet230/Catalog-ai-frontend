'use client';

import { useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { Button } from '@/app/components/ui';
import { CheckCircle2, Loader2 } from 'lucide-react';

export interface AccountDetailsFormValues {
  name: string;
  email: string;
  company: string;
  phone: string;
  timezone: string;
  website?: string;
}

interface AccountDetailsFormProps {
  initialValues: AccountDetailsFormValues;
}

const timezoneOptions = [
  'America/Bogota',
  'America/Mexico_City',
  'America/Lima',
  'America/Santiago',
  'Europe/Madrid',
];

const validationSchema = Yup.object({
  name: Yup.string().required('Required field'),
  company: Yup.string().required('Required field'),
  phone: Yup.string().min(7, 'Invalid number').required('Required field'),
  timezone: Yup.string().required('Select a time zone'),
  website: Yup.string().url('Must be a valid URL').notRequired(),
});

export function AccountDetailsForm({ initialValues }: AccountDetailsFormProps) {
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(null);

  const formik = useFormik<AccountDetailsFormValues>({
    initialValues,
    enableReinitialize: true,
    validationSchema,
    onSubmit: async (values, { setSubmitting }) => {
      // Placeholder for future API call
      await new Promise(resolve => setTimeout(resolve, 900));
      setLastSavedAt(
        new Date().toLocaleTimeString('es-ES', {
          hour: '2-digit',
          minute: '2-digit',
        })
      );
      setSubmitting(false);
    },
  });

  const { handleSubmit, getFieldProps, errors, touched, isSubmitting, dirty } = formik;

  return (
    <form onSubmit={handleSubmit} className="card-base p-6 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-wide text-slate-400">General info</p>
          <h2 className="text-2xl font-semibold text-white">Account details</h2>
          <p className="text-sm text-slate-400 mt-1">
            Update your information so all catalogs stay in sync.
          </p>
        </div>
        {lastSavedAt && (
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-4 py-2 text-sm text-emerald-200">
            <CheckCircle2 className="w-4 h-4" />
            Saved at {lastSavedAt}
          </div>
        )}
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="label-base-form">
            Full name
          </label>
          <input id="name" type="text" className="input-base" {...getFieldProps('name')} />
          {touched.name && errors.name && (
            <p className="mt-2 text-sm text-rose-400">{errors.name}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="label-base-form">
            Email
          </label>
          <input
            id="email"
            type="email"
            className="input-base bg-white/5 text-slate-400 cursor-not-allowed"
            readOnly
            {...getFieldProps('email')}
          />
        </div>

        <div>
          <label htmlFor="company" className="label-base-form">
            Company
          </label>
          <input id="company" type="text" className="input-base" {...getFieldProps('company')} />
          {touched.company && errors.company && (
            <p className="mt-2 text-sm text-rose-400">{errors.company}</p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="label-base-form">
            Phone
          </label>
          <input id="phone" type="tel" className="input-base" {...getFieldProps('phone')} />
          {touched.phone && errors.phone && (
            <p className="mt-2 text-sm text-rose-400">{errors.phone}</p>
          )}
        </div>

        <div>
          <label htmlFor="timezone" className="label-base-form">
            Time zone
          </label>
          <select id="timezone" className="input-base" {...getFieldProps('timezone')}>
            <option value="">Select a time zone</option>
            {timezoneOptions.map(zone => (
              <option key={zone} value={zone}>
                {zone}
              </option>
            ))}
          </select>
          {touched.timezone && errors.timezone && (
            <p className="mt-2 text-sm text-rose-400">{errors.timezone}</p>
          )}
        </div>

        <div>
          <label htmlFor="website" className="label-base-form">
            Website
          </label>
          <input id="website" type="url" className="input-base" {...getFieldProps('website')} />
          {touched.website && errors.website && (
            <p className="mt-2 text-sm text-rose-400">{errors.website}</p>
          )}
        </div>
      </div>

      <div className="flex items-center justify-end gap-3">
        <span className="text-sm text-slate-400">Last manual update 2 days ago</span>
        <Button
          type="submit"
          variant="gradient-cyan"
          disabled={!dirty || isSubmitting}
          className="min-w-[180px]"
        >
          {isSubmitting ? (
            <span className="flex items-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin" />
              Saving...
            </span>
          ) : (
            'Save changes'
          )}
        </Button>
      </div>
    </form>
  );
}

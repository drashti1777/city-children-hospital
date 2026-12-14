'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  APPOINTMENT_DOCTORS,
  APPOINTMENT_TIME_SLOTS,
  DEPT_DOCTOR_MAP,
  DOCTOR_TIMES,
} from '@/data/doctors';
import { CustomSelect } from './CustomSelect';
import { ScallopButton } from './ScallopButton';
import { SuccessModal, type SuccessModalPayload } from './SuccessModal';

interface AppointmentValues {
  fname: string;
  lname: string;
  dob: string;
  age: string;
  phone: string;
  email: string;
  doctor: string;
  gender: string;
  weight: string;
  visitDate: string;
  appointmentTime: string;
  complain: string;
}

type AppointmentErrors = Partial<Record<keyof AppointmentValues, string>>;

function calcAgeText(dobStr: string): string {
  if (!dobStr) return '';
  const dob = new Date(`${dobStr}T00:00:00`);
  const now = new Date();
  if (Number.isNaN(dob.getTime()) || dob > now) return '';

  let years = now.getFullYear() - dob.getFullYear();
  let months = now.getMonth() - dob.getMonth();
  let days = now.getDate() - dob.getDate();

  if (days < 0) {
    months -= 1;
    const prevMonthDays = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
    days += prevMonthDays;
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }
  return `${years} years ${months} months ${days} days`;
}

function getDateBounds() {
  const today = new Date();
  const todayStr = today.toISOString().split('T')[0];
  const maxDate = new Date(today.getTime() + 10 * 86400000).toISOString().split('T')[0];
  return { todayStr, maxDate };
}

export function AppointmentForm() {
  const searchParams = useSearchParams();
  const [{ todayStr, maxDate }] = useState(() => getDateBounds());

  const [values, setValues] = useState<AppointmentValues>({
    fname: '',
    lname: '',
    dob: '',
    age: '',
    phone: '',
    email: '',
    doctor: '',
    gender: '',
    weight: '',
    visitDate: todayStr,
    appointmentTime: APPOINTMENT_TIME_SLOTS[0],
    complain: '',
  });

  const [errors, setErrors] = useState<AppointmentErrors>({});
  const [modal, setModal] = useState<SuccessModalPayload | null>(null);

  const firstRef = useRef<HTMLInputElement | null>(null);
  const lastRef = useRef<HTMLInputElement | null>(null);
  const dobRef = useRef<HTMLInputElement | null>(null);
  const ageRef = useRef<HTMLInputElement | null>(null);
  const phoneRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const doctorTriggerRef = useRef<HTMLButtonElement | null>(null);
  const genderTriggerRef = useRef<HTMLButtonElement | null>(null);
  const weightRef = useRef<HTMLInputElement | null>(null);
  const visitDateRef = useRef<HTMLInputElement | null>(null);
  const timeTriggerRef = useRef<HTMLButtonElement | null>(null);
  const complainRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const preDoc = searchParams.get('doctor');
    const preDept = searchParams.get('dept');
    const matchQuery = (
      preDoc ||
      (preDept && DEPT_DOCTOR_MAP[preDept.toLowerCase()]) ||
      ''
    )
      .trim()
      .toLowerCase();

    if (!matchQuery) return;

    const matched = APPOINTMENT_DOCTORS.find(
      (opt) =>
        opt.value &&
        (opt.value.toLowerCase().includes(matchQuery) ||
          opt.label.toLowerCase().includes(matchQuery))
    );

    if (matched) {
      setValues((prev) => {
        const allowed = DOCTOR_TIMES[matched.value] || null;
        const nextTime =
          allowed && !allowed.includes(prev.appointmentTime)
            ? allowed[0]
            : prev.appointmentTime;
        return { ...prev, doctor: matched.value, appointmentTime: nextTime };
      });
    }
  }, [searchParams]);

  const timeOptions = useMemo(() => {
    const allowed = DOCTOR_TIMES[values.doctor] || null;
    return APPOINTMENT_TIME_SLOTS.map((slot) => ({
      value: slot,
      label: slot,
      disabled: Boolean(allowed && !allowed.includes(slot)),
    }));
  }, [values.doctor]);

  const validateField = (key: keyof AppointmentValues, val: string): string => {
    switch (key) {
      case 'fname':
        return val.trim() ? '' : 'First name is required.';
      case 'lname':
        return val.trim() ? '' : 'Last name is required.';
      case 'dob':
        if (!val) return 'Date of birth is required.';
        return new Date(`${val}T00:00:00`) > new Date()
          ? 'Date of birth cannot be in the future.'
          : '';
      case 'age':
        return val.trim() ? '' : 'Age is required.';
      case 'phone': {
        const digits = val.replace(/\D/g, '');
        if (!digits) return 'Phone number is required.';
        if (digits.length !== 10) return 'Phone number must be exactly 10 digits.';
        return /^[6-9]\d{9}$/.test(digits)
          ? ''
          : 'Enter a valid Indian mobile number (starts with 6–9).';
      }
      case 'email': {
        const trimmed = val.trim();
        if (!trimmed) return 'Email is required.';
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)
          ? ''
          : 'Please enter a valid email address.';
      }
      case 'doctor':
        return val ? '' : 'Please select a doctor.';
      case 'gender':
        return val ? '' : 'Please select gender.';
      case 'weight':
        return val.trim() ? '' : 'Weight is required.';
      case 'visitDate':
        return val ? '' : 'Appointment date is required.';
      case 'appointmentTime':
        return val ? '' : 'Appointment time is required.';
      case 'complain':
        return val.trim() ? '' : 'Please enter complain details.';
    }
  };

  const updateValue = (key: keyof AppointmentValues, nextVal: string) => {
    setValues((prev) => ({ ...prev, [key]: nextVal }));
    if (errors[key]) {
      const msg = validateField(key, nextVal);
      setErrors((prev) => ({ ...prev, [key]: msg }));
    }
  };

  const handleDoctorChange = (nextDoctor: string) => {
    const allowed = DOCTOR_TIMES[nextDoctor] || null;
    const nextTime =
      allowed && !allowed.includes(values.appointmentTime) ? allowed[0] : values.appointmentTime;
    setValues((prev) => ({ ...prev, doctor: nextDoctor, appointmentTime: nextTime }));
    setErrors((prev) => ({
      ...prev,
      doctor: validateField('doctor', nextDoctor),
      appointmentTime: validateField('appointmentTime', nextTime),
    }));
  };

  const handleDobChange = (nextDob: string) => {
    const computedAge = calcAgeText(nextDob);
    setValues((prev) => ({
      ...prev,
      dob: nextDob,
      age: computedAge || prev.age,
    }));
    setErrors((prev) => ({
      ...prev,
      dob: validateField('dob', nextDob),
      ...(computedAge ? { age: '' } : {}),
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const orderedFields: {
      key: keyof AppointmentValues;
      focusEl: HTMLElement | null;
    }[] = [
      { key: 'fname', focusEl: firstRef.current },
      { key: 'lname', focusEl: lastRef.current },
      { key: 'dob', focusEl: dobRef.current },
      { key: 'age', focusEl: ageRef.current },
      { key: 'phone', focusEl: phoneRef.current },
      { key: 'email', focusEl: emailRef.current },
      { key: 'doctor', focusEl: doctorTriggerRef.current },
      { key: 'gender', focusEl: genderTriggerRef.current },
      { key: 'weight', focusEl: weightRef.current },
      { key: 'visitDate', focusEl: visitDateRef.current },
      { key: 'appointmentTime', focusEl: timeTriggerRef.current },
      { key: 'complain', focusEl: complainRef.current },
    ];

    const nextErrors: AppointmentErrors = {};
    let firstInvalidEl: HTMLElement | null = null;
    let valid = true;

    for (const item of orderedFields) {
      const msg = validateField(item.key, values[item.key]);
      if (msg) {
        nextErrors[item.key] = msg;
        valid = false;
        if (!firstInvalidEl) firstInvalidEl = item.focusEl;
      }
    }

    setErrors(nextErrors);
    if (!valid) {
      firstInvalidEl?.focus();
      return;
    }

    const fullName = `${values.fname.trim()} ${values.lname.trim()}`.trim() || 'Patient';
    const doc = values.doctor || 'Selected Doctor';
    const dateVal = values.visitDate || todayStr;
    const slotVal = values.appointmentTime;
    const phoneVal = values.phone.trim();
    const refId = `CCH-${Math.floor(100000 + Math.random() * 900000)}`;

    setModal({
      pill: `Booking Ref: ${refId}`,
      title: 'Appointment Request Confirmed!',
      message: `${fullName} • ${doc} on ${dateVal} (${slotVal}). Confirmation details for +91 ${phoneVal}.`,
      ctaText: 'Done',
    });

    setValues({
      fname: '',
      lname: '',
      dob: '',
      age: '',
      phone: '',
      email: '',
      doctor: '',
      gender: '',
      weight: '',
      visitDate: todayStr,
      appointmentTime: APPOINTMENT_TIME_SLOTS[0],
      complain: '',
    });
    setErrors({});
  };

  return (
    <>
      <form id="appointmentForm" noValidate onSubmit={handleSubmit}>
        <div className="nb-appt-cols">
          {/* Left column */}
          <div className="nb-appt-col">
            <div className={`nb-cf-group${errors.fname ? ' is-invalid' : ''}`}>
              <label htmlFor="apptFirstName" className="nb-appt-label">
                First Name<span>*</span>
              </label>
              <div className="nb-cf-field">
                <input
                  ref={firstRef}
                  type="text"
                  id="apptFirstName"
                  name="fname"
                  placeholder="Enter your First Name"
                  required
                  value={values.fname}
                  aria-invalid={errors.fname ? 'true' : 'false'}
                  onChange={(e) => updateValue('fname', e.target.value)}
                  onBlur={() =>
                    setErrors((p) => ({ ...p, fname: validateField('fname', values.fname) }))
                  }
                />
              </div>
              <span className="nb-cf-err" id="errApptFirstName" role="alert">
                {errors.fname ?? ''}
              </span>
            </div>

            <div className={`nb-cf-group${errors.lname ? ' is-invalid' : ''}`}>
              <label htmlFor="apptLastName" className="nb-appt-label">
                Last Name<span>*</span>
              </label>
              <div className="nb-cf-field">
                <input
                  ref={lastRef}
                  type="text"
                  id="apptLastName"
                  name="lname"
                  placeholder="Enter your Last Name"
                  required
                  value={values.lname}
                  aria-invalid={errors.lname ? 'true' : 'false'}
                  onChange={(e) => updateValue('lname', e.target.value)}
                  onBlur={() =>
                    setErrors((p) => ({ ...p, lname: validateField('lname', values.lname) }))
                  }
                />
              </div>
              <span className="nb-cf-err" id="errApptLastName" role="alert">
                {errors.lname ?? ''}
              </span>
            </div>

            <div className={`nb-cf-group${errors.dob ? ' is-invalid' : ''}`}>
              <label htmlFor="birth_date" className="nb-appt-label">
                Date of Birth<span>*</span>
              </label>
              <div className="nb-cf-field">
                <input
                  ref={dobRef}
                  type="date"
                  id="birth_date"
                  name="date_of_birth"
                  max={todayStr}
                  required
                  value={values.dob}
                  aria-invalid={errors.dob ? 'true' : 'false'}
                  onChange={(e) => handleDobChange(e.target.value)}
                />
              </div>
              <span className="nb-cf-err" id="errApptDob" role="alert">
                {errors.dob ?? ''}
              </span>
            </div>

            <div className={`nb-cf-group${errors.age ? ' is-invalid' : ''}`}>
              <label htmlFor="age" className="nb-appt-label">
                Age<span>*</span>
              </label>
              <div className="nb-cf-field">
                <input
                  ref={ageRef}
                  type="text"
                  id="age"
                  name="age"
                  placeholder="Enter your Age"
                  required
                  value={values.age}
                  aria-invalid={errors.age ? 'true' : 'false'}
                  onChange={(e) => updateValue('age', e.target.value)}
                  onBlur={() =>
                    setErrors((p) => ({ ...p, age: validateField('age', values.age) }))
                  }
                />
              </div>
              <span className="nb-cf-err" id="errApptAge" role="alert">
                {errors.age ?? ''}
              </span>
            </div>

            <div className={`nb-cf-group${errors.phone ? ' is-invalid' : ''}`}>
              <label htmlFor="apptPhone" className="nb-appt-label">
                Phone Number<span>*</span>
              </label>
              <div className="nb-cf-field">
                <span className="nb-cf-prefix" aria-hidden="true">
                  +91
                </span>
                <input
                  ref={phoneRef}
                  type="tel"
                  id="apptPhone"
                  name="phone"
                  inputMode="numeric"
                  maxLength={10}
                  pattern="[6-9][0-9]{9}"
                  placeholder="Enter your phone number"
                  required
                  value={values.phone}
                  aria-invalid={errors.phone ? 'true' : 'false'}
                  onChange={(e) => {
                    const digits = e.target.value.replace(/\D/g, '').slice(0, 10);
                    updateValue('phone', digits);
                  }}
                  onBlur={() =>
                    setErrors((p) => ({ ...p, phone: validateField('phone', values.phone) }))
                  }
                />
              </div>
              <span className="nb-cf-err" id="errApptPhone" role="alert">
                {errors.phone ?? ''}
              </span>
            </div>

            <div className={`nb-cf-group${errors.email ? ' is-invalid' : ''}`}>
              <label htmlFor="apptEmail" className="nb-appt-label">
                Email<span>*</span>
              </label>
              <div className="nb-cf-field">
                <input
                  ref={emailRef}
                  type="email"
                  id="apptEmail"
                  name="email"
                  placeholder="Enter your email"
                  required
                  value={values.email}
                  aria-invalid={errors.email ? 'true' : 'false'}
                  onChange={(e) => updateValue('email', e.target.value)}
                  onBlur={() =>
                    setErrors((p) => ({ ...p, email: validateField('email', values.email) }))
                  }
                />
              </div>
              <span className="nb-cf-err" id="errApptEmail" role="alert">
                {errors.email ?? ''}
              </span>
            </div>
          </div>

          {/* Right column */}
          <div className="nb-appt-col">
            <div className={`nb-cf-group${errors.doctor ? ' is-invalid' : ''}`}>
              <label htmlFor="doctor_name" className="nb-appt-label">
                Doctor<span>*</span>
              </label>
              <CustomSelect
                id="doctor_name"
                name="doctor_name"
                value={values.doctor}
                options={APPOINTMENT_DOCTORS}
                required
                invalid={Boolean(errors.doctor)}
                triggerRef={doctorTriggerRef}
                onChange={handleDoctorChange}
              />
              <span className="nb-cf-err" id="errApptDoctor" role="alert">
                {errors.doctor ?? ''}
              </span>
            </div>

            <div className={`nb-cf-group${errors.gender ? ' is-invalid' : ''}`}>
              <label htmlFor="apptGender" className="nb-appt-label">
                Gender<span>*</span>
              </label>
              <CustomSelect
                id="apptGender"
                name="gender"
                value={values.gender}
                options={[
                  { value: '', label: 'Select Gender' },
                  { value: 'Male', label: 'Male' },
                  { value: 'Female', label: 'Female' },
                ]}
                required
                invalid={Boolean(errors.gender)}
                triggerRef={genderTriggerRef}
                onChange={(val) => {
                  updateValue('gender', val);
                  setErrors((p) => ({ ...p, gender: validateField('gender', val) }));
                }}
              />
              <span className="nb-cf-err" id="errApptGender" role="alert">
                {errors.gender ?? ''}
              </span>
            </div>

            <div className={`nb-cf-group${errors.weight ? ' is-invalid' : ''}`}>
              <label htmlFor="apptWeight" className="nb-appt-label">
                Weight<span>*</span>
              </label>
              <div className="nb-cf-field">
                <input
                  ref={weightRef}
                  type="text"
                  id="apptWeight"
                  name="weight"
                  placeholder="Enter your Weight"
                  required
                  value={values.weight}
                  aria-invalid={errors.weight ? 'true' : 'false'}
                  onChange={(e) => updateValue('weight', e.target.value)}
                  onBlur={() =>
                    setErrors((p) => ({ ...p, weight: validateField('weight', values.weight) }))
                  }
                />
              </div>
              <span className="nb-cf-err" id="errApptWeight" role="alert">
                {errors.weight ?? ''}
              </span>
            </div>

            <div className={`nb-cf-group${errors.visitDate ? ' is-invalid' : ''}`}>
              <label htmlFor="visitDate" className="nb-appt-label">
                Appointment Date<span>*</span>
              </label>
              <div className="nb-cf-field">
                <input
                  ref={visitDateRef}
                  type="date"
                  id="visitDate"
                  name="appointment_date"
                  min={todayStr}
                  max={maxDate}
                  required
                  value={values.visitDate}
                  aria-invalid={errors.visitDate ? 'true' : 'false'}
                  onChange={(e) => {
                    updateValue('visitDate', e.target.value);
                    setErrors((p) => ({
                      ...p,
                      visitDate: validateField('visitDate', e.target.value),
                    }));
                  }}
                />
              </div>
              <span className="nb-cf-err" id="errApptDate" role="alert">
                {errors.visitDate ?? ''}
              </span>
            </div>

            <div className={`nb-cf-group${errors.appointmentTime ? ' is-invalid' : ''}`}>
              <label htmlFor="select2" className="nb-appt-label">
                Appointment Time<span>*</span>
              </label>
              <CustomSelect
                id="select2"
                name="appointment_time"
                value={values.appointmentTime}
                options={timeOptions}
                required
                invalid={Boolean(errors.appointmentTime)}
                triggerRef={timeTriggerRef}
                onChange={(val) => {
                  updateValue('appointmentTime', val);
                  setErrors((p) => ({
                    ...p,
                    appointmentTime: validateField('appointmentTime', val),
                  }));
                }}
              />
              <span className="nb-cf-err" id="errApptTime" role="alert">
                {errors.appointmentTime ?? ''}
              </span>
            </div>

            <div className={`nb-cf-group${errors.complain ? ' is-invalid' : ''}`}>
              <label htmlFor="apptComplain" className="nb-appt-label">
                Complain<span>*</span>
              </label>
              <div className="nb-cf-field">
                <input
                  ref={complainRef}
                  type="text"
                  id="apptComplain"
                  name="complain"
                  placeholder="Enter your Complain"
                  required
                  value={values.complain}
                  aria-invalid={errors.complain ? 'true' : 'false'}
                  onChange={(e) => updateValue('complain', e.target.value)}
                  onBlur={() =>
                    setErrors((p) => ({
                      ...p,
                      complain: validateField('complain', values.complain),
                    }))
                  }
                />
              </div>
              <span className="nb-cf-err" id="errApptComplain" role="alert">
                {errors.complain ?? ''}
              </span>
            </div>
          </div>
        </div>

        <div className="nb-appt-submit">
          <ScallopButton type="submit" label="Book Appointment" />
        </div>
      </form>

      <SuccessModal modal={modal} onClose={() => setModal(null)} />
    </>
  );
}

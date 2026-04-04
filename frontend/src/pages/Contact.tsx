import React from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import { Send, Phone, Mail, MessageCircle, MapPin } from 'lucide-react';
import toast from 'react-hot-toast';
import { SEOHead } from '@/components/common/SEOHead';
import { Button } from '@/components/ui/Button';
import { Accordion } from '@/components/ui/Accordion';
import { SITE_CONFIG, WHATSAPP_URL } from '@/lib/constants';
import { FAQS } from '@/data/faqs';
import { cn } from '@/lib/utils';
import { emailService, type ContactFormEmailData } from '@/lib/emailService';

// ------------------------------------
// Zod schema for contact form validation
// ------------------------------------
const contactSchema = z.object({
  fullName: z
    .string()
    .min(2, 'Please enter your full name')
    .max(80, 'Name is too long'),
  email: z
    .string()
    .email('Please enter a valid email address'),
  phone: z
    .string()
    .min(10, 'Please enter a valid phone number')
    .max(20, 'Phone number is too long'),
  age: z
    .string()
    .min(1, 'Please enter your age')
    .refine((val) => {
      const num = parseInt(val, 10);
      return !isNaN(num) && num >= 16 && num <= 100;
    }, 'Age must be between 16 and 100'),
  sex: z
    .string()
    .min(1, 'Please select your sex'),
  country: z
    .string()
    .min(2, 'Please select your country'),
  countryOther: z.string().optional(),
  educationLevel: z
    .string()
    .min(1, 'Please select your education level'),
  educationLevelOther: z.string().optional(),
  programInterest: z
    .string()
    .min(1, 'Please select a program'),
  programInterestOther: z.string().optional(),
  intakeYear: z
    .string()
    .min(1, 'Please select your target intake'),
  afterStudyPlans: z
    .string()
    .min(1, 'Please tell us what you want to do after your studies'),
  message: z
    .string()
    .min(20, 'Please tell us a bit more - at least 20 characters')
    .max(1000, 'Message is too long (max 1000 characters)'),
  agreeToTerms: z
    .boolean()
    .refine((val) => val === true, 'You must agree to our terms to proceed'),
  subscribeNewsletter: z.boolean().optional(),
});

type ContactFormData = z.infer<typeof contactSchema>;

// ------------------------------------
// Form field component
// ------------------------------------
interface FieldProps {
  label: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
  id: string;
}

const Field: React.FC<FieldProps> = ({ label, error, required, children, id }) => (
  <div className="flex flex-col gap-1.5">
    <label
      htmlFor={id}
      className="text-body-sm font-semibold text-gray-700"
    >
      {label}
      {required && (
        <span className="ml-1 text-brand-red-500" aria-label="required">
          *
        </span>
      )}
    </label>
    {children}
    {error && (
      <p
        id={`${id}-error`}
        role="alert"
        className="flex items-center gap-1.5 text-body-xs font-medium text-error"
        aria-live="polite"
      >
        <span aria-hidden="true">&#x26A0;</span>
        {error}
      </p>
    )}
  </div>
);

// ------------------------------------
// Contact Page
// ------------------------------------
const Contact: React.FC = () => {
  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      subscribeNewsletter: true,
    },
  });

  // Watch form values for conditional rendering
  const country = useWatch({ control, name: 'country' });
  const educationLevel = useWatch({ control, name: 'educationLevel' });
  const programInterest = useWatch({ control, name: 'programInterest' });

  const onSubmit = async (data: ContactFormData) => {
    try {
      // Send emails using the email service
      const result = await emailService.sendContactFormEmails(data as ContactFormEmailData);
      
      if (result.adminSent && result.userSent) {
        toast.success('Message sent! Check your email for confirmation. We will get back to you within 24 hours.');
      } else if (result.adminSent) {
        toast.success('Message sent! We will get back to you within 24 hours.');
      } else {
        toast.error('Email sending failed. Please try WhatsApp or call us directly.');
      }
      
      reset();
    } catch (error) {
      console.error('Form submission error:', error);
      toast.error('Something went wrong. Please try WhatsApp or call us directly.');
    }
  };

  const inputClass = (hasError: boolean) =>
    cn(
      'input-base',
      hasError
        ? 'border-error focus:border-error focus:ring-error/20'
        : ''
    );

  return (
    <>
      <SEOHead
        title="Contact Us - Book Your Free Consultation"
        description="Book a free 30-minute consultation with Study Bridge Consulting. We help students with study abroad applications, visa guidance, and accommodation support."
        canonical={`${SITE_CONFIG.url}/contact`}
      />

      {/* Page hero */}
      <section
        className="bg-brand-navy-500 pt-32 pb-16"
        aria-labelledby="contact-page-heading"
      >
        <div className="container-site text-center">
          <span className="mb-4 inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-label-md font-semibold uppercase tracking-widest text-brand-red-300">
            Get in Touch
          </span>
          <h1
            id="contact-page-heading"
            className="text-balance text-display-md font-bold text-white"
          >
            Book Your Free Consultation
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-body-lg text-white/70">
            Tell us about your situation and we will map out the right study pathway for you.
            No commitment, no pressure.
          </p>
        </div>
      </section>

      {/* Main content */}
      <section className="section-py bg-brand-cream">
        <div className="container-site">
          <div className="grid gap-16 lg:grid-cols-2">

            {/* Left - Form */}
            <motion.div
              initial={{ opacity: 0, x: -32 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="rounded-3xl bg-white p-8 shadow-card md:p-10">
                <h2 className="mb-2 text-display-sm font-bold text-brand-navy-500">
                  Start Your Study Journey
                </h2>
                <p className="mb-8 text-body-md text-gray-600">
                  Fill in the form below and our advisor will reach out within 24 hours to schedule
                  your free 30-minute consultation.
                </p>

                {isSubmitSuccessful ? (
                  <div
                    role="alert"
                    aria-live="polite"
                    className="flex flex-col items-center gap-4 rounded-2xl bg-green-50 p-8 text-center"
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl">
                      <span aria-hidden="true">&#x2705;</span>
                    </div>
                    <h3 className="text-body-xl font-bold text-green-800">Message Received!</h3>
                    <p className="text-body-md text-green-700">
                      Thank you for reaching out. We will contact you within 24 hours. While
                      you wait, feel free to explore our{' '}
                      <a href="/study-abroad" className="font-semibold underline">
                        study abroad guide
                      </a>
                      .
                    </p>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit(onSubmit)}
                    noValidate
                    aria-label="Contact and consultation booking form"
                  >
                    <div className="grid gap-5 sm:grid-cols-2">
                      {/* Full name */}
                      <div className="sm:col-span-2">
                        <Field
                          id="fullName"
                          label="Full Name"
                          required
                          error={errors.fullName?.message}
                        >
                          <input
                            id="fullName"
                            type="text"
                            autoComplete="name"
                            placeholder="e.g. Chidera Okonkwo"
                            className={inputClass(!!errors.fullName)}
                            aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                            aria-invalid={!!errors.fullName}
                            {...register('fullName')}
                          />
                        </Field>
                      </div>

                      {/* Email */}
                      <Field id="email" label="Email Address" required error={errors.email?.message}>
                        <input
                          id="email"
                          type="email"
                          autoComplete="email"
                          placeholder="you@example.com"
                          className={inputClass(!!errors.email)}
                          aria-describedby={errors.email ? 'email-error' : undefined}
                          aria-invalid={!!errors.email}
                          {...register('email')}
                        />
                      </Field>

                      {/* Phone */}
                      <Field id="phone" label="Phone / WhatsApp" required error={errors.phone?.message}>
                        <input
                          id="phone"
                          type="tel"
                          autoComplete="tel"
                          placeholder="+234 800 000 0000"
                          className={inputClass(!!errors.phone)}
                          aria-describedby={errors.phone ? 'phone-error' : undefined}
                          aria-invalid={!!errors.phone}
                          {...register('phone')}
                        />
                      </Field>

                      {/* Age */}
                      <Field id="age" label="Age" required error={errors.age?.message}>
                        <input
                          id="age"
                          type="number"
                          min="16"
                          max="100"
                          placeholder="e.g. 22"
                          className={inputClass(!!errors.age)}
                          aria-describedby={errors.age ? 'age-error' : undefined}
                          aria-invalid={!!errors.age}
                          {...register('age')}
                        />
                      </Field>

                      {/* Sex */}
                      <Field id="sex" label="Sex" required error={errors.sex?.message}>
                        <select
                          id="sex"
                          className={inputClass(!!errors.sex)}
                          aria-describedby={errors.sex ? 'sex-error' : undefined}
                          aria-invalid={!!errors.sex}
                          {...register('sex')}
                        >
                          <option value="">Select sex</option>
                          <option value="Male">Male</option>
                          <option value="Female">Female</option>
                          <option value="Prefer not to say">Prefer not to say</option>
                        </select>
                      </Field>

                      {/* Country */}
                      <Field id="country" label="Country of Residence" required error={errors.country?.message}>
                        <select
                          id="country"
                          className={inputClass(!!errors.country)}
                          aria-describedby={errors.country ? 'country-error' : undefined}
                          aria-invalid={!!errors.country}
                          {...register('country')}
                        >
                          <option value="">Select your country</option>
                          <option value="Nigeria">Nigeria</option>
                          <option value="Ghana">Ghana</option>
                          <option value="Kenya">Kenya</option>
                          <option value="South Africa">South Africa</option>
                          <option value="Other">Other</option>
                        </select>
                      </Field>

                      {/* Country Other (conditional) */}
                      {country === 'Other' && (
                        <Field id="countryOther" label="Please specify your country" required error={errors.countryOther?.message}>
                          <input
                            id="countryOther"
                            type="text"
                            placeholder="Enter your country"
                            className={inputClass(!!errors.countryOther)}
                            aria-describedby={errors.countryOther ? 'countryOther-error' : undefined}
                            aria-invalid={!!errors.countryOther}
                            {...register('countryOther')}
                          />
                        </Field>
                      )}

                      {/* Education level */}
                      <Field
                        id="educationLevel"
                        label="Highest Education"
                        required
                        error={errors.educationLevel?.message}
                      >
                        <select
                          id="educationLevel"
                          className={inputClass(!!errors.educationLevel)}
                          aria-describedby={errors.educationLevel ? 'educationLevel-error' : undefined}
                          aria-invalid={!!errors.educationLevel}
                          {...register('educationLevel')}
                        >
                          <option value="">Select education level</option>
                          <option value="WAEC/SSCE">WAEC / SSCE</option>
                          <option value="OND">OND (Ordinary National Diploma)</option>
                          <option value="HND">HND (Higher National Diploma)</option>
                          <option value="BSc">Bachelor's Degree</option>
                          <option value="MSc">Master's Degree</option>
                          <option value="Other">Other</option>
                        </select>
                      </Field>

                      {/* Education Level Other (conditional) */}
                      {educationLevel === 'Other' && (
                        <Field id="educationLevelOther" label="Please specify your education level" required error={errors.educationLevelOther?.message}>
                          <input
                            id="educationLevelOther"
                            type="text"
                            placeholder="Enter your education level"
                            className={inputClass(!!errors.educationLevelOther)}
                            aria-describedby={errors.educationLevelOther ? 'educationLevelOther-error' : undefined}
                            aria-invalid={!!errors.educationLevelOther}
                            {...register('educationLevelOther')}
                          />
                        </Field>
                      )}

                      {/* Program interest */}
                      <Field
                        id="programInterest"
                        label="Program Interest"
                        required
                        error={errors.programInterest?.message}
                      >
                        <select
                          id="programInterest"
                          className={inputClass(!!errors.programInterest)}
                          aria-describedby={errors.programInterest ? 'programInterest-error' : undefined}
                          aria-invalid={!!errors.programInterest}
                          {...register('programInterest')}
                        >
                          <option value="">Select program type</option>
                          <option value="Language School">Language School</option>
                          <option value="University (Undergraduate)">University - Undergraduate</option>
                          <option value="University (Postgraduate)">University - Postgraduate</option>
                          <option value="Vocational College">Vocational College</option>
                          <option value="Not Sure">I am not sure yet</option>
                          <option value="Other">Other</option>
                        </select>
                      </Field>

                      {/* Program Interest Other (conditional) */}
                      {programInterest === 'Other' && (
                        <Field id="programInterestOther" label="Please specify your program interest" required error={errors.programInterestOther?.message}>
                          <input
                            id="programInterestOther"
                            type="text"
                            placeholder="Enter your program interest"
                            className={inputClass(!!errors.programInterestOther)}
                            aria-describedby={errors.programInterestOther ? 'programInterestOther-error' : undefined}
                            aria-invalid={!!errors.programInterestOther}
                            {...register('programInterestOther')}
                          />
                        </Field>
                      )}

                      {/* Target intake */}
                      <Field
                        id="intakeYear"
                        label="Target Intake"
                        required
                        error={errors.intakeYear?.message}
                      >
                        <select
                          id="intakeYear"
                          className={inputClass(!!errors.intakeYear)}
                          aria-describedby={errors.intakeYear ? 'intakeYear-error' : undefined}
                          aria-invalid={!!errors.intakeYear}
                          {...register('intakeYear')}
                        >
                          <option value="">Select intake</option>
                          <option value="April 2026">April 2026</option>
                          <option value="July 2026">July 2026</option>
                          <option value="October 2026">October 2026</option>
                          <option value="Not Sure">Not sure yet</option>
                        </select>
                      </Field>

                      {/* After Study Plans */}
                      <div className="sm:col-span-2">
                        <Field
                          id="afterStudyPlans"
                          label="What do you want to do after your studies?"
                          required
                          error={errors.afterStudyPlans?.message}
                        >
                          <textarea
                            id="afterStudyPlans"
                            rows={3}
                            placeholder="Tell us about your career goals, further education plans, or any other aspirations you have after completing your studies..."
                            className={cn(inputClass(!!errors.afterStudyPlans), 'resize-none')}
                            aria-describedby={errors.afterStudyPlans ? 'afterStudyPlans-error' : undefined}
                            aria-invalid={!!errors.afterStudyPlans}
                            {...register('afterStudyPlans')}
                          />
                        </Field>
                      </div>

                      {/* Message */}
                      <div className="sm:col-span-2">
                        <Field
                          id="message"
                          label="Tell Us About Your Situation"
                          required
                          error={errors.message?.message}
                        >
                          <textarea
                            id="message"
                            rows={5}
                            placeholder="Tell us about your background, goals, and any questions you have about studying abroad..."
                            className={cn(inputClass(!!errors.message), 'resize-none')}
                            aria-describedby={errors.message ? 'message-error' : undefined}
                            aria-invalid={!!errors.message}
                            {...register('message')}
                          />
                        </Field>
                      </div>

                      {/* Newsletter */}
                      <div className="sm:col-span-2">
                        <label className="flex cursor-pointer items-start gap-3">
                          <input
                            type="checkbox"
                            className="mt-1 h-4 w-4 rounded border-gray-300 text-brand-red-500 focus:ring-brand-red-500/30"
                            {...register('subscribeNewsletter')}
                          />
                          <span className="text-body-sm text-gray-600">
                            Send me the free study abroad guide PDF and monthly
                            updates
                          </span>
                        </label>
                      </div>

                      {/* Terms */}
                      <div className="sm:col-span-2">
                        <div>
                          <label className="flex cursor-pointer items-start gap-3">
                            <input
                              type="checkbox"
                              className={cn(
                                'mt-1 h-4 w-4 rounded border-gray-300 text-brand-red-500 focus:ring-brand-red-500/30',
                                errors.agreeToTerms && 'border-error'
                              )}
                              aria-describedby={errors.agreeToTerms ? 'agreeToTerms-error' : undefined}
                              aria-invalid={!!errors.agreeToTerms}
                              {...register('agreeToTerms')}
                            />
                            <span className="text-body-sm text-gray-600">
                              I agree to be contacted by Study Bridge Consulting about my inquiry.
                              I have read and accept the{' '}
                              <a href="/privacy" className="font-semibold text-brand-red-500 underline">
                                Privacy Policy
                              </a>
                              . *
                            </span>
                          </label>
                          {errors.agreeToTerms && (
                            <p
                              id="agreeToTerms-error"
                              role="alert"
                              className="mt-1.5 flex items-center gap-1.5 text-body-xs font-medium text-error"
                              aria-live="polite"
                            >
                              {errors.agreeToTerms.message}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>

                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      fullWidth
                      isLoading={isSubmitting}
                      className="!text-white mt-6"
                      rightIcon={!isSubmitting ? <Send className="h-5 w-5" aria-hidden="true" /> : undefined}
                      aria-label="Submit your consultation request"
                    >
                      {isSubmitting ? 'Sending...' : 'Send My Request'}
                    </Button>

                    <p className="mt-3 text-center text-body-xs text-gray-400">
                      We respond within 24 hours. Your information is never shared.
                    </p>
                  </form>
                )}
              </div>
            </motion.div>

            {/* Right - Info & FAQ */}
            <motion.div
              initial={{ opacity: 0, x: 32 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="flex flex-col gap-8"
            >
              {/* Direct contact */}
              <div className="rounded-2xl bg-white p-6 shadow-card">
                <h2 className="mb-5 text-body-xl font-bold text-brand-navy-500">
                  Prefer to Reach Us Directly?
                </h2>
                <div className="space-y-4" aria-label="Direct contact options">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 rounded-xl border border-green-100 bg-green-50 p-4 transition-all hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500/30"
                    aria-label="Chat with us on WhatsApp - opens in new tab"
                  >
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-[#25D366] text-white">
                      <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-body-sm font-semibold text-gray-900">WhatsApp</p>
                      <p className="text-body-xs text-gray-500">Fastest response - usually within hours</p>
                    </div>
                  </a>
                  <a
                    href={`tel:${SITE_CONFIG.phone.primary}`}
                    className="flex items-center gap-4 rounded-xl border border-brand-navy-100 bg-brand-navy-50 p-4 transition-all hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy-500/30"
                    aria-label={`Call us at ${SITE_CONFIG.phone.display}`}
                  >
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-brand-navy-500 text-white">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-body-sm font-semibold text-gray-900">Phone</p>
                      <p className="text-body-xs text-gray-500">{SITE_CONFIG.phone.display}</p>
                    </div>
                  </a>
                  <a
                    href={`mailto:${SITE_CONFIG.email.primary}`}
                    className="flex items-center gap-4 rounded-xl border border-gray-100 bg-gray-50 p-4 transition-all hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400/30"
                    aria-label={`Email us at ${SITE_CONFIG.email.primary}`}
                  >
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-gray-700 text-white">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-body-sm font-semibold text-gray-900">Email</p>
                      <p className="text-body-xs text-gray-500">{SITE_CONFIG.email.primary}</p>
                    </div>
                  </a>
                </div>
              </div>

              {/* Office locations */}
              <div className="rounded-2xl bg-white p-6 shadow-card">
                <div className="mb-4 flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-brand-navy-500" />
                  <h3 className="text-body-lg font-bold text-brand-navy-500">Our Offices</h3>
                </div>
                <div className="space-y-4">
                  {[
                    { location: 'Japan Office', address: SITE_CONFIG.address.japan, flag: '🇯🇵' },
                    { location: 'Nigeria Office', address: SITE_CONFIG.address.nigeria, flag: '🇳🇬' },
                  ].map(({ location, address, flag }) => (
                    <div key={location} className="flex items-start gap-3">
                      <span className="text-xl" aria-hidden="true">{flag}</span>
                      <div>
                        <p className="text-body-sm font-semibold text-gray-900">{location}</p>
                        <p className="text-body-xs text-gray-500">{address}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* FAQ */}
              <div>
                <h3 className="mb-4 text-body-xl font-bold text-brand-navy-500">
                  Frequently Asked Questions
                </h3>
                <Accordion items={FAQS.slice(0, 5)} />
                <div className="mt-4 text-center">
                  <a
                    href="/study-in-japan#faq"
                    className="text-body-sm font-semibold text-brand-red-500 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red-500/30 focus-visible:rounded"
                  >
                    View all frequently asked questions
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;

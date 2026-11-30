import React from 'react';
import PaymentFields from "./PaymentFields";
import CardFields from "./CardFields";
import useTuitionPayment from "../../hooks/useTuitionPayment";
import FormField from "../common/FormField";
import useFormFields from "../../hooks/useFormFields";
import {useTranslation} from "../../i18n/LanguageContext";
import {formatMoney, PAYMENT_CURRENCIES} from "../../services/utils";
import {getPayableStage, getScheduledLessons, getStageLessons} from "../../services/tuition";
import "../../styles/payment/TuitionPaymentForm.css";

const TuitionPaymentForm = ({userId, student, courses = [], progress, paidStages, defaultAmount = 500, onSuccess, onCancel}) => {
    const {t, locale} = useTranslation();
    const [values, handleChange] = useFormFields({
        courseId: courses[0]?.lessonDescriptorId ?? '',
        amount: defaultAmount,
        currency: PAYMENT_CURRENCIES[0],
        description: 'Tuition fee payment'
    });
    const {pay, ready, loading, errorMessage} = useTuitionPayment(onSuccess);
    const {courseId, amount, currency, description} = values;
    const hasCourses = courses.length > 0;

    // stages are paid in order: the first unpaid one of the selected course.
    // undefined while loading, null if there is no stage with lessons to pay
    const stage = progress && paidStages
        ? getPayableStage(paidStages[courseId] || [], getScheduledLessons(progress[courseId]))
        : undefined;

    const getRequest = () => {
        const course = courses.find(c => String(c.lessonDescriptorId) === String(courseId));
        return {
            user: {
                id: Number(userId),
                firstName: student?.user?.name,
                lastName: student?.user?.lastName,
                email: student?.user?.email,
                phone: student?.phone
            },
            currency: {code: currency, amount: parseFloat(amount)},
            course: {id: Number(course.lessonDescriptorId), name: course.lessonTitle},
            stage,
            description
        };
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (stage) pay(getRequest);
    };

    return (
        <form onSubmit={handleSubmit} className="tuition-form">
            {hasCourses ? (
                <>
                    <FormField label={t('tuition.course')} labelClassName="payment-label" className="payment-field">
                        <select name="courseId" value={courseId} onChange={handleChange} required>
                            {courses.map(c => (
                                <option key={c.lessonDescriptorId} value={c.lessonDescriptorId}>{c.lessonTitle}</option>
                            ))}
                        </select>
                    </FormField>

                    <div className="tuition-form-stage">
                        {stage
                            ? <span className="strong-text">{t('scale.stage', {stage, ...getStageLessons(stage)})}</span>
                            : t(stage === null ? 'tuition.noStage' : 'payments.loading')}
                    </div>
                </>
            ) : (
                <p className="tuition-form-warning">{t('tuition.noCourses')}</p>
            )}

            <PaymentFields values={values} onChange={handleChange} disabled={loading}/>
            <CardFields/>

            {errorMessage && <div className="alert-error">{errorMessage}</div>}

            <div className="tuition-form-actions">
                {onCancel && (
                    <button type="button" onClick={onCancel} disabled={loading} className="tuition-form-cancel">
                        {t('common.cancel')}
                    </button>
                )}
                <button
                    type="submit"
                    disabled={!ready || loading || !stage || !hasCourses}
                    className="tuition-form-pay"
                >
                    {loading ? t('tuition.processing') : t('tuition.pay', {amount: formatMoney(Number(amount), currency, locale)})}
                </button>
            </div>
        </form>
    );
};

export default TuitionPaymentForm;

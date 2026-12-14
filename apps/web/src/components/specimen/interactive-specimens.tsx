"use client";
import { useId, useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Dialog } from "@/components/ui/dialog";
import { Notice } from "@/components/ui/notice";
import { Accordion } from "@/components/ui/accordion";
import { Icon } from "@/components/ui/icon";

export function ActionSpecimens() {
  const [count, setCount] = useState(0);
  return (
    <>
      <div className="action-pair">
        <div className="action-panel">
          <span className="eyebrow">على الحجر</span>
          <Button arrow onClick={() => setCount(count + 1)}>
            جرّب الفعل الأساسي
          </Button>
          <Button variant="secondary" arrow onClick={() => setCount(count + 1)}>
            الفعل الثانوي
          </Button>
          <a className="text-link" href="#forms">
            انتقل إلى الحقول <Icon name="arrow" />
          </a>
        </div>
        <div className="action-panel action-panel--dark" data-theme="dark">
          <span className="eyebrow">في الظل</span>
          <Button arrow onClick={() => setCount(count + 1)}>
            جرّب الفعل الأساسي
          </Button>
          <Button variant="secondary" arrow onClick={() => setCount(count + 1)}>
            الفعل الثانوي
          </Button>
          <a className="text-link" href="#layers">
            استكشف الحالات <Icon name="arrow" />
          </a>
        </div>
      </div>
      <p className="caption action-feedback" role="status">
        {count
          ? `نُفّذ التفاعل محلياً ${count} مرة. لا إرسال أو حجز.`
          : "كل الأفعال هنا عينات محلية. جرّب اللمس أو لوحة المفاتيح."}
      </p>
      <div className="state-strip">
        <div>
          <span className="caption">تركيز مرئي · عينة ثابتة</span>
          <Button className="focus-specimen">وضوح بلا تردد</Button>
        </div>
        <div>
          <span className="caption">غير متاح · مع السبب</span>
          <Button disabled>غير متاح في المعاينة</Button>
        </div>
        <div>
          <span className="caption">انتظار · عينة ثابتة</span>
          <Button loading>جارٍ التحقق…</Button>
        </div>
      </div>
    </>
  );
}

export function FormSpecimens() {
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const nameRef = useRef<HTMLInputElement>(null);
  const nameId = useId();
  const purposeId = useId();
  const [name, setName] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    if (name.trim().length < 2) {
      setError("اكتب كلمتين أو حرفين على الأقل لتجربة الحقل.");
      nameRef.current?.focus();
      return;
    }
    setError("");
    setMessage("اكتمل التحقق داخل المتصفح. لم تُرسل أو تُحفظ أي بيانات.");
  }
  return (
    <div className="form-layout">
      <form className="form-specimen" noValidate onSubmit={submit}>
        <p className="eyebrow">جرّب الحقول · استخدم اسماً تجريبياً</p>
        <div className="field">
          <label htmlFor={nameId}>
            الاسم التجريبي <span aria-hidden="true">*</span>
          </label>
          <input
            ref={nameRef}
            id={nameId}
            name="demo-name"
            autoComplete="off"
            required
            maxLength={120}
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (error) setError("");
              setMessage("");
            }}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? `${nameId}-error` : `${nameId}-hint`}
          />
          <span id={`${nameId}-hint`} className="field-hint" hidden={!!error}>
            حقل مطلوب للتجربة فقط، لا تدخل معلومات شخصية.
          </span>
          {error && (
            <span id={`${nameId}-error`} className="field-error">
              خطأ: {error}
            </span>
          )}
        </div>
        <div className="field">
          <label htmlFor={purposeId}>مسار التجربة</label>
          <select id={purposeId} defaultValue="guest">
            <option value="guest">واجهة الضيوف</option>
            <option value="owner">واجهة الملاك</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="demo-note">
            ملاحظة تجريبية <span className="optional">اختياري</span>
          </label>
          <textarea
            id="demo-note"
            rows={3}
            maxLength={500}
            autoComplete="off"
            aria-describedby="demo-note-hint"
          />
          <span id="demo-note-hint" className="field-hint">
            تظل الكتابة في هذه الصفحة فقط.
          </span>
        </div>
        <label className="choice">
          <input type="checkbox" defaultChecked />
          <span>أرغب في تجربة حالات الواجهة</span>
        </label>
        <fieldset className="radio-group">
          <legend>طريقة العرض</legend>
          <label className="choice">
            <input
              type="radio"
              name="demo-layout"
              value="calm"
              defaultChecked
            />
            <span>هادئ</span>
          </label>
          <label className="choice">
            <input type="radio" name="demo-layout" value="detailed" />
            <span>مفصّل</span>
          </label>
        </fieldset>
        <Button type="submit" arrow>
          اختبر التحقق محلياً
        </Button>
        <div className="form-result" aria-live="polite" aria-atomic="true">
          {message && (
            <Notice tone="success" title="نجح الاختبار المحلي">
              {message}
            </Notice>
          )}
        </div>
      </form>
      <div className="field-state-panel">
        <h3 className="ui-heading">تفاصيل تُقرأ بوضوح</h3>
        <Field
          label="نص صحيح"
          value="عينة تجريبية"
          readOnly
          success="الحقل مكتمل في هذه العينة."
        />
        <Field
          label="حالة خطأ ثابتة"
          value=""
          readOnly
          error="هذا الحقل يحتاج إلى قيمة."
        />
        <Field
          label="حقل معطّل"
          value="غير متاح في هذه العينة"
          disabled
          hint="السبب يظهر بجوار الحالة دائماً."
        />
        <Field
          label="تاريخ معزول الاتجاه"
          type="date"
          defaultValue="2027-07-12"
          dir="ltr"
          hint="عينة حقل أصلي، لا تقويم حجز أو إتاحة."
        />
        <Field
          label="مرجع لاتيني تجريبي"
          defaultValue="THARA–DEMO–07"
          dir="ltr"
          hint="الاتجاه داخل الحقل مستقل عن العربية."
        />
      </div>
    </div>
  );
}

export function LayerSpecimens() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const [toast, setToast] = useState(false);
  const [tip, setTip] = useState(false);
  const tooltipId = useId();
  return (
    <>
      <div className="layer-layout">
        <div className="layer-intro">
          <h3>
            مساحة للفعل.
            <br />
            ومساحة للتنفس.
          </h3>
          <p>
            سطح واضح، عنوان متصل، وتركيز يعود إلى مكانه. جرّب الحوار والقائمة من
            أي مقاس.
          </p>
          <Button
            variant="secondary"
            arrow
            ref={trigger}
            onClick={() => setOpen(true)}
          >
            افتح الحوار التجريبي
          </Button>
          <Button variant="text" onClick={() => setToast(true)}>
            اعرض إشعاراً محلياً
          </Button>
          <div
            className="tooltip-wrap"
            onMouseEnter={() => setTip(true)}
            onMouseLeave={() => setTip(false)}
          >
            <button
              type="button"
              className="icon-button"
              aria-label="معلومة عن العينات"
              aria-describedby={tip ? tooltipId : undefined}
              onFocus={() => setTip(true)}
              onBlur={() => setTip(false)}
              onClick={() => setTip(!tip)}
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  setTip(false);
                  e.stopPropagation();
                }
              }}
            >
              <Icon name="info" />
            </button>
            {tip && (
              <span id={tooltipId} role="tooltip" className="tooltip">
                كل المحتوى هنا عينة داخل معاينة خاصة.
              </span>
            )}
          </div>
        </div>
        <div className="notice-stack">
          <Notice title="معلومة واضحة">
            الأرقام اللاتينية تُعزل عن اتجاه النص: <bdi>12–15 / 07 / 2027</bdi>.
          </Notice>
          <Notice tone="warning" title="حالة انتظار · عينة">
            لا تعني هذه الحالة احتجاز موعد أو تأكيد حجز.
          </Notice>
          <Notice tone="error" title="خطأ · عينة">
            تعذّر إتمام العملية التجريبية. البيانات المكتوبة تبقى في مكانها.
          </Notice>
          <Notice tone="success" title="نجاح · عينة مرئية">
            تُستخدم هذه اللغة فقط لنتيجة مؤكدة من مصدرها في التشغيل الفعلي.
          </Notice>
        </div>
      </div>
      <div className="accordion-group">
        <Accordion title="هل هذه واجهة الحجز النهائية؟">
          هذه لوحة مكونات فقط. سيُبنى حجز المميزة لاحقاً بمكوّن موحد في H07 وA07
          بعد اعتماد السياسة ومراجعة المحرك.
        </Accordion>
        <Accordion title="كيف تتعامل الواجهة مع تقليل الحركة؟">
          يظل النص كاملاً، وتُطبق الحالات فوراً. تتوقف انتقالات المكونات دون فقد
          الوظيفة أو تأخير التركيز.
        </Accordion>
      </div>
      <div className="empty-state">
        <span className="eyebrow">حالة خالية · عينة</span>
        <h3>التفاصيل تأتي من مصدرها.</h3>
        <p>لا توجد حقائق أو صور عقارات منشورة في نظام التصميم.</p>
        <a className="text-link" href="#catalog">
          شاهد حدود المحتوى <Icon name="arrow" />
        </a>
      </div>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        returnFocusRef={trigger}
        title="كل شيء في مكانه"
      >
        <p>
          هذا حوار تجريبي، وليس نافذة حجز. جرّب Tab وShift + Tab، ثم Escape. يعود
          التركيز إلى زر الفتح.
        </p>
        <Field label="حقل داخل الحوار" placeholder="عينة فقط" />
        <Notice title="لا إرسال فعلي">لا يتصل هذا الحوار بأي خدمة.</Notice>
        <Button onClick={() => setOpen(false)}>أغلق وعد إلى المعاينة</Button>
      </Dialog>
      <div
        className="toast-region"
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        {toast && (
          <div className="toast">
            <p>ظهر الإشعار محلياً. لا إرسال أو حفظ.</p>
            <button
              type="button"
              className="icon-button"
              aria-label="إغلاق الإشعار"
              onClick={() => setToast(false)}
            >
              <Icon name="close" />
            </button>
          </div>
        )}
      </div>
    </>
  );
}

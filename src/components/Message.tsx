import { Obj, Words } from './Obj';

export function Message({ name }: { name: string }) {
  return (
    <section className="desk" aria-label="පෞද්ගලික ආරාධනාව" data-live>
      <Obj name="book-top" className="d-book" depth={26} />
      <Obj name="sprig" className="d-sprig" depth={-20} />
      <div className="letter">
        <div className="letter-gleam" aria-hidden="true" />
        <div className="letter-paper">
          <img src="/images/logo-red.webp" width="600" height="310" loading="lazy" decoding="async" alt="" />
          {name && <p className="letter-name"><Words text={`ආදරණීය ${name},`} /></p>}
          <p><Words text="ඔබේ අනාගත සිහින සැබෑ කරගැනීමේ නව ගමන ආරම්භ කිරීමට කාලයයි." /></p>
          <p>
            <strong><Words text="2029 උසස් පෙළ නව පන්ති ආරම්භක දිනයට" /></strong>
            <Words text="සිසුල්කා අපි ඔබට ආදරයෙන් ආරාධනා කරමු." />
          </p>
        </div>
      </div>
      <Obj name="pencil-top" className="d-pencil" depth={-34} />
      <div className="desk-lamp" aria-hidden="true" />
    </section>
  );
}

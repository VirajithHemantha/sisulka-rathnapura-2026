import { Message } from './Message';
import { Streams } from './Streams';
import { Results } from './Results';
import { Transport } from './Transport';
import { OpeningDay } from './OpeningDay';
import { Contact } from './Contact';
import { Closing } from './Closing';

/** Everything below the hero. Downloaded behind the envelope so the first page appears sooner. */
export default function Journey({ name }: { name: string }) {
  return (
    <>
      <Message name={name} />
      <Streams />
      <Results />
      <Transport />
      <OpeningDay />
      <Contact />
      <Closing />
    </>
  );
}

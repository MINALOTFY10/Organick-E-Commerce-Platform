import { useState } from "react";
import { deleteProductReview, submitProductReview } from "@/actions/review-actions";
import { Button, ButtonLink } from "@/components/form/button";
import { Choices } from "@/components/form/choices";
import { LongField } from "@/components/form/fields";
import { Message } from "@/components/form/message";
import { Trouble } from "@/components/form/trouble";
import { type Rules, useChecked } from "@/components/form/use-checked";
import { usePress, useSend } from "@/components/form/use-send";
import type { Mine, MyWords as Words } from "@/lib/shop/mine";
import type { ShelfProduct } from "@/lib/shop/shelf";
import { useLang } from "@/lib/shop/use-lang";
import { RATINGS, REFUSED, SAY, wordFor } from "../_parts/say";
import s from "./said.module.css";
import { signInFor } from "./sign-in-for";

/** The API takes no more letters. */
const MOST = 2000;
const RULES: Rules = {
  rating: { ok: (answer) => answer !== "", say: SAY.needRating },
  comment: { ok: (answer) => answer !== "", say: SAY.needWords },
};

interface FormProps { id: string; words: Words | null; close: () => void; sent: (words: Words) => void }

function Form({ id, words, close, sent }: FormProps) {
  const { t } = useLang();
  const { send, busy, result } = useSend(async (answers) => {
    const rating = Number(answers.get("rating")), comment = String(answers.get("comment")).trim();
    const answer = await submitProductReview({ productId: id, rating, comment });
    if (answer.success) sent({ rating, comment, status: "Pending" });
    return answer;
  });
  const { wrong, form } = useChecked(RULES, send);
  return (
    <form {...form} className={s.form}>
      <Choices name="rating" label={t(SAY.how)} options={RATINGS.map((word, at) => ({ value: String(RATINGS.length - at), label: t(word) }))} error={wrong.rating} defaultValue={words ? String(words.rating) : undefined} required />
      <LongField name="comment" label={t(SAY.words)} error={wrong.comment} defaultValue={words?.comment} maxLength={MOST} required />
      <Trouble result={result} refused={REFUSED} />
      <div className={s.ways}><Button type="submit" busy={busy}>{t(SAY.send)}</Button><Button kind="quiet" onClick={close}>{t(SAY.leave)}</Button></div>
    </form>
  );
}

interface MyWordsProps { product: ShelfProduct & { id: string }; mine: Mine; change: (part: Partial<Mine>) => void }

/** The place for the words of this customer: nothing yet, writing, or written. */
export function MyWords({ product, mine: { signedIn, review }, change }: MyWordsProps) {
  const { t, lang } = useLang();
  const [writes, setWrites] = useState(false);
  const away = usePress(() => deleteProductReview(product.id), { then: () => change({ review: null }) });
  if (!signedIn) return <ButtonLink href={signInFor(product, lang, "#say")} kind="second">{t(SAY.sayIt)}</ButtonLink>;
  if (writes) return <Form id={product.id} words={review} close={() => setWrites(false)} sent={(words) => { change({ review: words }); setWrites(false); }} />;
  if (!review) return <Button kind="second" onClick={() => setWrites(true)}>{t(SAY.sayIt)}</Button>;
  return (
    <div className={s.mine}>
      <h3>{t(wordFor(review.rating))}</h3>
      <blockquote dir="auto">{review.comment}</blockquote>
      {review.status === "Pending" && <Message kind="info" title={t(SAY.weRead)}>{t(SAY.weReadText)}</Message>}
      {review.status === "Rejected" && <Message kind="info" title={t(SAY.notShown)}>{t(SAY.notShownText)}</Message>}
      <div className={s.ways}><Button kind="quiet" onClick={() => setWrites(true)}>{t(SAY.change)}</Button><Button kind="quiet" busy={away.busy} onClick={away.send}>{t(SAY.remove)}</Button></div>
      <Trouble result={away.result} refused={REFUSED} />
    </div>
  );
}

/**
 * Checks a form before sending. Any field with `required` (or a data-check of "phone" / "email")
 * is validated; problems are listed in the shared pop-up (src/components/FormAlert.astro)
 * and the fields are outlined in red. Returns true when everything is fine.
 *
 * The label shown in the pop-up comes from the field's data-label attribute.
 * A group of checkboxes wrapped in an element with `data-required-group` needs at least one ticked.
 */
type Field = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

const isPhone = (v: string) => /^(\+?91[\s-]?)?[6-9]\d{9}$/.test(v.replace(/[\s-]/g, ""));
const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

export function checkForm(form: HTMLFormElement): boolean {
  const fields = [...form.querySelectorAll<Field>("[required], [data-check]")];
  const empty: string[] = [];
  const wrong: string[] = [];
  let first: HTMLElement | null = null;

  for (const f of fields) {
    const v = f.value.trim();
    const name = f.dataset.label || f.name;
    let bad = false;
    if (f.required && !v) {
      empty.push(name);
      bad = true;
    } else if (v && f.dataset.check === "phone" && !isPhone(v)) {
      wrong.push(`${name}: please enter a valid 10-digit mobile number`);
      bad = true;
    } else if (v && f.dataset.check === "email" && !isEmail(v)) {
      wrong.push(`${name}: please check the email address`);
      bad = true;
    }
    f.toggleAttribute("aria-invalid", bad);
    if (bad) {
      first ??= f;
      f.addEventListener("input", () => f.removeAttribute("aria-invalid"), { once: true });
      f.addEventListener("change", () => f.removeAttribute("aria-invalid"), { once: true });
    }
  }

  for (const g of form.querySelectorAll<HTMLElement>("[data-required-group]")) {
    const boxes = [...g.querySelectorAll<HTMLInputElement>("input[type=checkbox]")];
    const bad = !boxes.some((b) => b.checked);
    g.toggleAttribute("aria-invalid", bad);
    if (bad) {
      empty.push(g.dataset.label || "Choice");
      first ??= boxes[0] ?? null;
      g.addEventListener("change", () => g.removeAttribute("aria-invalid"), { once: true });
    }
  }

  if (!empty.length && !wrong.length) return true;

  const dlg = document.getElementById("form-alert") as HTMLDialogElement | null;
  if (!dlg) {
    alert([...empty.map((n) => `${n} is empty`), ...wrong].join("\n"));
    first?.focus();
    return false;
  }
  dlg.querySelector("[data-alert-text]")!.textContent = empty.length
    ? empty.length === 1
      ? "This field is empty:"
      : "These fields are empty:"
    : "Please check this:";
  const list = dlg.querySelector("[data-alert-list]")!;
  list.replaceChildren(
    ...[...empty.map((n) => ({ t: n, i: "✏️" })), ...wrong.map((t) => ({ t, i: "⚠️" }))].map(({ t, i }) => {
      const li = document.createElement("li");
      li.className = "flex items-center gap-3 rounded-2xl bg-coral-soft px-4 py-2.5 font-bold text-ink";
      li.textContent = `${i}  ${t}`;
      return li;
    }),
  );
  // If the form itself is inside an open dialog, stack the alert on top of it
  dlg.showModal();
  dlg.addEventListener("close", () => first?.focus(), { once: true });
  return false;
}

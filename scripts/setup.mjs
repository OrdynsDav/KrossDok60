import { existsSync, mkdirSync, readFileSync, writeFileSync, copyFileSync } from "node:fs"
import { dirname } from "node:path"

if (!existsSync("src")) {
  console.error("Запускайте из корня проекта (там, где лежит папка src).")
  process.exit(1)
}

const force = process.argv.includes("--force")
const created = []
const skipped = []

function write(path, content, { overwrite = force } = {}) {
  if (existsSync(path) && !overwrite) {
    skipped.push(path)
    return
  }
  mkdirSync(dirname(path), { recursive: true })
  writeFileSync(path, content)
  created.push(path)
}

const C = "src/components"
const EMPTY_SCSS = ".root {\n}\n"

// ---------- Что создаём ----------
const layout = ["Header", "Footer"]
const sections = [
  ["Hero", null],
  ["Services", "services"],
  ["Advantages", "advantages"],
  ["LogisticsBand", null],
  ["Process", "process"],
  ["Terms", "terms"],
  ["Contacts", "contacts"],
]

// ---------- lib/cn.ts ----------
write(
  "src/lib/cn.ts",
  `type ClassValue =
  | string
  | number
  | null
  | undefined
  | false
  | ClassValue[]
  | Record<string, unknown>

export function cn(...values: ClassValue[]): string {
  const out: string[] = []

  for (const value of values) {
    if (!value) continue

    if (typeof value === "string" || typeof value === "number") {
      out.push(String(value))
    } else if (Array.isArray(value)) {
      const nested = cn(...value)
      if (nested) out.push(nested)
    } else if (typeof value === "object") {
      for (const key in value) {
        if (value[key]) out.push(key)
      }
    }
  }

  return out.join(" ")
}
`
)

// ---------- shared ----------
write(
  `${C}/shared/Section/Section.astro`,
  `---
import { cn } from "@/lib/cn"
import styles from "./Section.module.scss"

interface Props {
  id?: string
  alt?: boolean
  class?: string
}

const { id, alt, class: className } = Astro.props
---

<section id={id} class={cn(styles.section, alt && styles.alt, className)}>
  <div class={styles.wrap}>
    <slot />
  </div>
</section>
`
)
write(
  `${C}/shared/Section/Section.module.scss`,
  `.section {
  padding-block: clamp(4rem, 3.25rem + 3.75vw, 6.25rem);
}

.alt {
  background: #f2f5f9;
}

.wrap {
  max-width: 75rem;
  margin-inline: auto;
  padding-inline: clamp(0.75rem, 0.5rem + 3.5vw, 4rem);
}
`
)

write(
  `${C}/shared/Button/Button.astro`,
  `---
import { cn } from "@/lib/cn"
import styles from "./Button.module.scss"

interface Props {
  href?: string
  variant?: "primary" | "ghost"
  class?: string
}

const { href, variant = "primary", class: className } = Astro.props
const Tag = href ? "a" : "button"
---

<Tag href={href} class={cn(styles.root, variant === "ghost" && styles.ghost, className)}>
  <slot />
</Tag>
`
)
write(
  `${C}/shared/Button/Button.module.scss`,
  `.root {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 3rem;
  padding: 0.75rem 1.5rem;
  border: 2px solid #002a5a;
  border-radius: 0.5rem;
  background: #002a5a;
  color: #fff;
  font: 600 0.875rem/1.2 inherit;
  text-decoration: none;
  cursor: pointer;
  transition: background 0.15s, color 0.15s;

  &:hover {
    background: transparent;
    color: #002a5a;
  }
}

.ghost {
  background: transparent;
  color: #002a5a;

  &:hover {
    background: #002a5a;
    color: #fff;
  }
}
`
)

for (const name of ["SectionHead", "CtaLine", "CtaPanel"]) {
  write(
    `${C}/shared/${name}/${name}.astro`,
    `---
import styles from "./${name}.module.scss"
---

<div class={styles.root}>
  <slot />
</div>
`
  )
  write(`${C}/shared/${name}/${name}.module.scss`, EMPTY_SCSS)
}

// ---------- layout ----------
const tag = { Header: "header", Footer: "footer" }
for (const name of layout) {
  write(
    `${C}/layout/${name}/${name}.astro`,
    `---
import styles from "./${name}.module.scss"
---

<${tag[name]} class={styles.root}>
  ${name}
</${tag[name]}>
`
  )
  write(`${C}/layout/${name}/${name}.module.scss`, EMPTY_SCSS)
}

// ---------- sections ----------
for (const [name, id] of sections) {
  write(
    `${C}/sections/${name}/${name}.astro`,
    `---
import Section from "@/components/shared/Section/Section.astro"
import styles from "./${name}.module.scss"
---

<Section${id ? ` id="${id}"` : ""} class={styles.root}>
  ${name}
</Section>
`
  )
  write(`${C}/sections/${name}/${name}.module.scss`, EMPTY_SCSS)
}

// ---------- layouts/Base.astro ----------
const globals = ["src/styles/globals.module.scss", "src/styles/globals.scss"].find(existsSync)
write(
  "src/layouts/Base.astro",
  `---
import "@fontsource-variable/montserrat/wght.css"
${globals ? `import "@/${globals.replace("src/", "")}"\n` : ""}
interface Props {
  title: string
  description: string
}

const { title, description } = Astro.props
const canonical = Astro.site ? new URL(Astro.url.pathname, Astro.site) : undefined
---

<!doctype html>
<html lang="ru">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="generator" content={Astro.generator} />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link rel="icon" href="/favicon.ico" />
    <title>{title}</title>
    <meta name="description" content={description} />
    {canonical && <link rel="canonical" href={canonical} />}
    <meta property="og:type" content="website" />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
  </head>
  <body>
    <slot />
  </body>
</html>
`
)

// ---------- pages/index.astro ----------
const imports = [
  ...layout.map((n) => `import ${n} from "@/components/layout/${n}/${n}.astro"`),
  ...sections.map(([n]) => `import ${n} from "@/components/sections/${n}/${n}.astro"`),
]
const index = `---
import Base from "@/layouts/Base.astro"
${imports.join("\n")}
---

<Base
  title="Кросс-док 60 — автомобильные перевозки грузов"
  description="Автомобильные перевозки грузов по Северо-Западу и Центру России: хранение на СВХ, экспедирование, документационная поддержка. Псков."
>
  <Header />
  <main>
${sections.map(([n]) => `    <${n} />`).join("\n")}
  </main>
  <Footer />
</Base>
`
const indexPath = "src/pages/index.astro"
if (existsSync(indexPath) && readFileSync(indexPath, "utf8") !== index) {
  copyFileSync(indexPath, indexPath + ".bak")
}
write(indexPath, index, { overwrite: true })

// ---------- алиас @/ в tsconfig ----------
try {
  const raw = readFileSync("tsconfig.json", "utf8")
  const json = JSON.parse(raw)
  json.compilerOptions ??= {}
  json.compilerOptions.paths ??= {}
  if (!json.compilerOptions.paths["@/*"]) {
    json.compilerOptions.paths["@/*"] = ["./src/*"]
    writeFileSync("tsconfig.json", JSON.stringify(json, null, 2) + "\n")
    console.log('tsconfig.json: добавлен алиас "@/*"')
  }
} catch {
  console.warn('Не удалось изменить tsconfig.json. Добавьте вручную: "compilerOptions": { "paths": { "@/*": ["./src/*"] } }')
}

console.log(`\nСоздано файлов: ${created.length}`)
created.forEach((p) => console.log("  +", p))
if (skipped.length) {
  console.log(`\nУже были, не тронуты: ${skipped.length} (для перезаписи: --force)`)
}
console.log("\nГотово. Запускайте: pnpm dev")
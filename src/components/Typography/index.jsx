const TAGS = {
  body: 'p',
  h1: 'h1',
  h2: 'h2',
}

const VARIANT_CLASS = {
  body: 'leading-[1.2]',
  h1: 'text-[1.9375rem] font-bold leading-[1.2]',
}

export const Typography = ({ variant, children }) => {
  const Component = TAGS[variant] || TAGS.body
  const className = VARIANT_CLASS[variant] || VARIANT_CLASS.body

  return <Component className={className}>{children}</Component>
}

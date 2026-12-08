import { Fragment, type ReactNode } from 'react';

/** "{name}" placeholders in a template replaced with nodes (an amount kept left to right in
    Arabic, a link). Shared by server and client components; placeholders without a value stay. */
export const fillAll = (template: string, values: Record<string, ReactNode>) =>
  template.split(/(\{\w+\})/).map((part, i) => <Fragment key={i}>{/^\{\w+\}$/.test(part) && part.slice(1, -1) in values ? values[part.slice(1, -1)] : part}</Fragment>);

/** One "{name}" placeholder replaced with a node. */
export const fill = (template: string, name: string, node: ReactNode) => fillAll(template, { [name]: node });

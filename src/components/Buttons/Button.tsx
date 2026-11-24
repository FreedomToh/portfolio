import {ButtonType} from "./buttonParams.ts"
import type {MouseEventHandler, ReactNode, Ref} from "react";
import cn from "classnames";
import styles from "./button.module.less";

interface CommonProps {
    children?: ReactNode
    type?: ButtonType
    rightIcon?: ReactNode
    leftIcon?: ReactNode
    className?: string
}

type Props = CommonProps & (
    | { href: string; ref?: Ref<HTMLAnchorElement>; onClick?: MouseEventHandler<HTMLAnchorElement> }
    | { href?: undefined; ref?: Ref<HTMLButtonElement>; onClick?: MouseEventHandler<HTMLButtonElement> }
)

export const Button = ({href, ref, onClick, children, leftIcon, rightIcon, className, type = ButtonType.primary}: Props) => {
    const classes = cn(styles.root, styles[type], className);
    const content = <>{leftIcon}{children}{rightIcon}</>;

    if (href !== undefined) {
        return <a ref={ref} href={href} onClick={onClick} className={classes}>{content}</a>;
    }

    return <button ref={ref} type="button" onClick={onClick} className={classes}>{content}</button>;
}

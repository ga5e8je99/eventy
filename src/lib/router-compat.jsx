'use client';
import { useRouter, usePathname, useSearchParams, useParams as useNextParams } from 'next/navigation';
import NextLink from 'next/link';
import React, { useEffect } from 'react';

export function useNavigate() {
  const router = useRouter();
  return (to, options) => {
    if (typeof to === 'number') {
      if (to < 0) {
        router.back();
      } else {
        router.forward();
      }
      return;
    }
    if (options?.replace) {
      router.replace(to);
    } else {
      router.push(to);
    }
  };
}

export function useLocation() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  return {
    pathname: pathname || "/",
    search: searchParams ? `?${searchParams.toString()}` : "",
    state: {},
  };
}

export function useParams() {
  return useNextParams() || {};
}

export const Link = React.forwardRef(function Link({ to, href, children, ...props }, ref) {
  const target = href || to;
  if (!target) {
    return (
      <span ref={ref} role="button" style={{ cursor: "pointer", ...props.style }} {...props}>
        {children}
      </span>
    );
  }
  return (
    <NextLink ref={ref} href={target} {...props}>
      {children}
    </NextLink>
  );
});

export function Navigate({ to, replace }) {
  const router = useRouter();
  useEffect(() => {
    if (replace) {
      router.replace(to);
    } else {
      router.push(to);
    }
  }, [to, replace, router]);
  return null;
}

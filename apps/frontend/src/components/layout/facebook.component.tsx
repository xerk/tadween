'use client';

import Script from 'next/script';
import { getCookie } from 'react-use-cookie';
import { useVariables } from '@gitroom/react/helpers/variable.context';

// The Meta cookies (_fbc / _fbp) for a checkout, saved on the subscription so
// the Stripe webhook's Conversions API events match this browser. None unless
// ads measurement is allowed (the cookie banner).
export const useMetaCookies = () => {
  const { trackingAllowed } = useVariables();
  if (!trackingAllowed) {
    return { fbc: '', fbp: '' };
  }
  return { fbc: getCookie('_fbc'), fbp: getCookie('_fbp') };
};

export const FacebookComponent = () => {
  const { trackingAllowed } = useVariables();
  // ads measurement refused, or not accepted yet in the consent region
  if (!process.env.NEXT_PUBLIC_FACEBOOK_PIXEL || !trackingAllowed) {
    return null;
  }
  return (
    <Script strategy="afterInteractive" id="fb-pixel">
      {`!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'/f.js');
fbq('init', '${process.env.NEXT_PUBLIC_FACEBOOK_PIXEL}');
fbq('track', 'PageView');
`}
    </Script>
  );
};

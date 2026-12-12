import { redirect } from 'next/navigation';

// The affiliate dashboard folded into Invite & earn (one program for
// everyone); emails and old links still point here
export default async function Page() {
  return redirect('/invite?tab=earnings');
}

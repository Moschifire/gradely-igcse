// app/api/zoho-lead/route.ts
import { NextResponse } from 'next/server';

interface LeadPayload {
    userType: 'individual' | 'school';
    nameOrSchool: string;
    extraInfo: string;
    subjects: string[];
    email: string;
    phone: string;
    preferredDate: string;
    preferredTimeSlot: string;
}

// 1. Helper to fetch a fresh Zoho access token
async function getZohoAccessToken(): Promise<string> {
    const accountsUrl = process.env.ZOHO_ACCOUNTS_URL || 'https://accounts.zoho.com';
    const params = new URLSearchParams({
        refresh_token: process.env.ZOHO_REFRESH_TOKEN || '',
        client_id: process.env.ZOHO_CLIENT_ID || '',
        client_secret: process.env.ZOHO_CLIENT_SECRET || '',
        grant_type: 'refresh_token',
    });

    const res = await fetch(`${accountsUrl}/oauth/v2/token?${params.toString()}`, {
        method: 'POST',
    });

    const data = await res.json();
    if (!res.ok || !data.access_token) {
        throw new Error(`Failed to refresh Zoho token: ${JSON.stringify(data)}`);
    }

    return data.access_token;
}

// 2. Main API Handler
export async function POST(req: Request) {
    try {
        const body: LeadPayload = await req.json();
        const accessToken = await getZohoAccessToken();
        const apiUrl = process.env.ZOHO_API_URL || 'https://www.zohoapis.com';

        let endpoint = '';
        let zohoRecord = {};

        if (body.userType === 'individual') {
            // Route to: "New Parents" Pipeline (Leads Module)
            endpoint = `${apiUrl}/crm/v6/Leads`;
            zohoRecord = {
                data: [
                    {
                        Last_Name: body.nameOrSchool || 'Parent Lead',
                        Email: body.email,
                        Phone: body.phone,
                        Lead_Source: 'IGCSE Prep Landing Page',
                        Pipeline: 'New Parents',
                        Description: `Student Year: ${body.extraInfo}\nSubjects: ${body.subjects.join(', ')}\nPreferred Call: ${body.preferredDate} (${body.preferredTimeSlot})`,
                    },
                ],
            };
        } else {
            // Route to: "Partnership" Pipeline (Deals Module)
            endpoint = `${apiUrl}/crm/v6/Deals`;
            zohoRecord = {
                data: [
                    {
                        Deal_Name: `${body.nameOrSchool} - Partnership`,
                        Pipeline: 'Partnership',
                        Stage: 'Qualification',
                        Lead_Source: 'IGCSE Prep Landing Page - School',
                        Description: `Contact Role: ${body.extraInfo}\nEmail: ${body.email}\nPhone: ${body.phone}\nSubjects Needed: ${body.subjects.join(', ')}\nPreferred Meeting Slot: ${body.preferredDate} (${body.preferredTimeSlot})`,
                    },
                ],
            };
        }

        const zohoResponse = await fetch(endpoint, {
            method: 'POST',
            headers: {
                Authorization: `Zoho-oauthtoken ${accessToken}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(zohoRecord),
        });

        const result = await zohoResponse.json();

        if (!zohoResponse.ok) {
            console.error('Zoho CRM Error Response:', result);
            return NextResponse.json({ success: false, error: result }, { status: 400 });
        }

        return NextResponse.json({ success: true, result });
    } catch (error: any) {
        console.error('Serverless Error:', error);
        return NextResponse.json({ success: false, message: error.message }, { status: 500 });
    }
}
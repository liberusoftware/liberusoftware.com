<?php

namespace App\Http\Controllers;

use App\Mail\ContactMail;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Validator;

class ContactController extends Controller
{
    public function index()
    {
        return view('contact');
    }

    public function submit(Request $request)
    {
        $validated = $request->validate([
            'name'         => ['required', 'string', 'max:100'],
            'email'        => ['required', 'email', 'max:150'],
            'company'      => ['nullable', 'string', 'max:120'],
            'product'      => ['nullable', 'string', 'max:100'],
            'subject'      => ['required', 'string', 'max:200'],
            'enquiry_type' => ['nullable', 'string', 'in:support,sales,general,partnership,other'],
            'message'      => ['required', 'string', 'max:5000'],
        ]);

        try {
            Mail::to('office@liberu.co.uk')->send(new ContactMail($validated));
        } catch (\Exception $e) {
            return redirect()->route('contact')
                ->withInput()
                ->with('error', 'Sorry, we were unable to send your message. Please try contacting us directly at support@liberu.co.uk.');
        }

        return redirect()->route('contact')
            ->with('success', 'Thank you for your message. We will be in touch shortly.');
    }

    public function submitApi(Request $request): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'name'         => ['required', 'string', 'max:100'],
            'email'        => ['required', 'email', 'max:150'],
            'company'      => ['nullable', 'string', 'max:120'],
            'product'      => ['nullable', 'string', 'max:100'],
            'enquiry_type' => ['required', 'string', 'in:support,sales,general,partnership,other'],
            'subject'      => ['required', 'string', 'max:200'],
            'message'      => ['required', 'string', 'max:5000'],
        ]);

        if ($validator->fails()) {
            return response()->json([
                'ok'      => false,
                'message' => 'Validation failed. Please review the highlighted fields.',
                'errors'  => $validator->errors()->toArray(),
            ], 422);
        }

        $validated = $validator->validated();
        $reference = 'LS-' . strtoupper(bin2hex(random_bytes(3)));
        $submittedAt = now()->toIso8601String();
        $validated['reference'] = $reference;

        try {
            Mail::to('office@liberu.co.uk')->send(new ContactMail($validated));
        } catch (\Throwable $e) {
            return response()->json([
                'ok'      => false,
                'message' => 'Sorry, we were unable to send your message. Please try contacting us directly at support@liberu.co.uk.',
            ], 500);
        }

        return response()->json([
            'ok'           => true,
            'reference'    => $reference,
            'submittedAt'  => $submittedAt,
            'enquiry_type' => $validated['enquiry_type'],
            'message'      => 'Your enquiry has been logged with Liberu Software.',
        ], 201);
    }
}

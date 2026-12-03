<?php
/**
 * KhaoPio Mast Raho — form settings.
 * Copy this file to config.php ONE LEVEL ABOVE public_html and fill it in.
 * Never upload config.php inside public_html.
 */
return [
    'site_name'      => 'KhaoPio Mast Raho',
    'recipient'      => 'bookings@example.com',   // where enquiries are delivered
    'from_email'     => 'website@example.com',    // a mailbox on your own domain
    'smtp_host'      => 'mail.example.com',       // leave '' to use PHP mail() instead
    'smtp_port'      => 587,
    'smtp_secure'    => 'tls',                    // 'tls' (587) or 'ssl' (465)
    'smtp_username'  => 'website@example.com',
    'smtp_password'  => 'CHANGE-ME',
    'rate_limit'     => 5,                        // max submissions per IP per hour
];

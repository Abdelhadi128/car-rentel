<?php

namespace App\Enums;

enum userRole: string
{
    case ADMINE = "admin";
    case USER = 'user';
    case SECRETARY = 'secretary';
}

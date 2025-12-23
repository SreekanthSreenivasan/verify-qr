export class accidentPart {
    type: string
    Participantion: string
    details:any
}



export class rasedAccident
{
    public static partsType: any[] = [{
        code: 1,
        description: "شخص "
    },
    {
        code: 2,
        description: "ممتلكات عامة"
    },
    {
        code: 3,
        description: "ممتلكات خاصة "
    },
    {
        code: 4,
        description: "ضد مجهول "
    },
    ]

    public static participantionType: any[] = [{
        code: 1,
        description: "متهم "
    },
    {
        code: 2,
        description: "مجني عليه"
    },
    {
        code: 3,
        description: "شاهد"
    },
    {
        code: 4,
        description: "مُبلغ"
    },
    ]
}
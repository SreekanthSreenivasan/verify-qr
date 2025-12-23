import { GCCCountry } from "./foreignVehicle";



export class GCCCountries {



    public static GCCList: GCCCountry[] = [
        {
            PlateCountryCode: 1,
            PlateCountryName: "KSA",
            PlateCountryNameAr: "السعودية",
            ForeignPlateCategory: [
                {
                    Code: 1,
                    Type: "خاص",
                    color: "الأبيض",
                    Details: []
                },
                {
                    Code: 2,
                    Type: "نقل عام",
                    color: "الأصفر",
                    Details: []
                },
                {
                    Code: 3,
                    Type: "نقل خاص",
                    color: "الأزرق",
                    Details: []
                },
                {
                    Code: 9,
                    Type: "دبلوماسي",
                    color: "الأخضر ",
                    Details: []
                },
                {
                    Code: 10,
                    Type: "خصوصي",
                    color: "بدون لون جانبي قاعدة بيضاء فقط",
                    Details: []
                }
            ]
        },
        {
            PlateCountryCode: 2,
            PlateCountryName: "BAHRAIN",
            PlateCountryNameAr: "البحرين",
            ForeignPlateCategory: [
                {
                    Code: 1,
                    Type: "خصوصي وسيارة تأجير أبيض",
                    color: "",
                    Details: []
                },
                {
                    Code: 2,
                    Type: "باص سياحي وشاحنة نقل عام وسيارة أجرة أصفر ",
                    color: "",
                    Details: []
                },
                {
                    Code: 3,
                    Type: "دبلوماسي أخضر ",
                    color: "",
                    Details: []
                },
                {
                    Code: 4,
                    Type: "نقل خاص وباص خاص برتقالي",
                    color: "",
                    Details: []
                },
                {
                    Code: 5,
                    Type: "تصدير أحمر",
                    color: "",
                    Details: []
                },
                {
                    Code: 6,
                    Type: " دراجة نارية",
                    color: "",
                    Details: []
                },
                {
                    Code: 7,
                    Type: "شبه مقطورة ",
                    color: "",
                    Details: []
                },
                {
                    Code: 8,
                    Type: "سباقات",
                    color: "",
                    Details: []
                },
                {
                    Code: 9,
                    Type: "أثرية",
                    color: "",
                    Details: []
                }
            ]
        },
        {
            PlateCountryCode: 3,
            PlateCountryName: "QATAR",
            PlateCountryNameAr: "قطر",
            ForeignPlateCategory: [
                {
                    Code: 1,
                    Type: "خصوصي",
                    color: "أبيض",
                    Details: []
                },
                {
                    Code: 2,
                    Type: "نقل خاص",
                    color: "أسود",
                    Details: []
                },
                {
                    Code: 13,
                    Type: "ليموزين",
                    color: "أبيض و رمادي",
                    Details: []
                },
                {
                    Code: 16,
                    Type: "دراجة",
                    color: "أبيض ",
                    Details: []
                },
                {
                    Code: 17,
                    Type: "نقل عام",
                    color: "أبيض و أحمر",
                    Details: []
                },
                {
                    Code: 19,
                    Type: "مقطورة",
                    color: "أبيض و أخضر",
                    Details: []
                },
                {
                    Code: 14,
                    Type: "مقطورة",
                    color: "برتقالي",
                    Details: []
                }
            ]
        },
        {
            PlateCountryCode: 4,
            PlateCountryName: "OMAN",
            PlateCountryNameAr: "عمان",
            ForeignPlateCategory: [{
                Code: 1,
                Type: "المركبات الخاصة",
                color: "الأصفر",
                Details: [{ plateCode: "أ", plateCodeColor: 6 }]
            },
            {
                Code: 2,
                Type: "اللوحات التجارية ",
                color: "الأحمر",
                Details: [
                    { plateCode: "ك أ", plateCodeColor: 7 }
                ]
            },

            {
                Code: 31,
                Type: "مركبات هيئة قنصلية",
                color: "رمادي",
                Details: [{ plateCode: "0", plateCodeColor: 1 }]
            },
            {
                Code: 18,
                Type: "لوحات الفحص",
                color: "الأخضر",
                Details: [{ plateCode: "فحص", plateCodeColor: 5 }]
            },
            {
                Code: 6,
                Type: "لوحات التصدير",
                color: "أزرق",
                Details: [{ plateCode: "تصدير", plateCodeColor: 2 }]
            },
            {
                Code: 11,
                Type: "لوحات حكومية",
                color: "أبيض",
                Details: [{ plateCode: "0", plateCodeColor: 1 }]
            },
            {
                Code: 30,
                Type: "لوحات هيئة سياسية",
                color: "أبيض",
                Details: [{ plateCode: "0", plateCodeColor: 1 }]
            }
            ]
        },
        //==========================================================
        //===================UAE====================================
        {
            PlateCountryCode: 5,
            PlateCountryName: "UAE",
            PlateCountryNameAr: "دبي",
            ForeignPlateCategory: [
                {
                    Code: 1,
                    Type: "خصوصي",
                    color: "",
                    Details: [
                        { plateCode: 15, plateCodeColor: "A" },
                        { plateCode: 16, plateCodeColor: "B" },
                        { plateCode: 17, plateCodeColor: "C" },
                        { plateCode: 18, plateCodeColor: "D" },
                        { plateCode: 19, plateCodeColor: "E" },
                        { plateCode: 20, plateCodeColor: "F" },
                        { plateCode: 21, plateCodeColor: "H" },
                        { plateCode: 22, plateCodeColor: "G" },
                        { plateCode: 23, plateCodeColor: "I" },
                        { plateCode: 24, plateCodeColor: "J" },
                        { plateCode: 25, plateCodeColor: "K" },
                        { plateCode: 26, plateCodeColor: "V" },
                        { plateCode: 27, plateCodeColor: "Y" },
                        { plateCode: 28, plateCodeColor: "L" },
                        { plateCode: 29, plateCodeColor: "M" },
                        { plateCode: 80, plateCodeColor: "N" },
                        { plateCode: 81, plateCodeColor: "O" },
                        { plateCode: 82, plateCodeColor: "P" },
                        { plateCode: 83, plateCodeColor: "Q" },
                        { plateCode: 84, plateCodeColor: "R" },
                        { plateCode: 85, plateCodeColor: "T" },
                        { plateCode: 86, plateCodeColor: "U" },
                        { plateCode: 88, plateCodeColor: "W" },
                        { plateCode: 89, plateCodeColor: "X" },
                        { plateCode: 91, plateCodeColor: "Z" },
                        { plateCode: 146, plateCodeColor: "S" },
                        { plateCode: 213, plateCodeColor: "AA" }
                    ]
                },
                {
                    Code: 2,
                    Type: "عمومي",
                    color: "",
                    Details: [
                        { plateCode: 4, plateCodeColor: "أخضر" }
                    ]
                },
                {
                    Code: 7,
                    Type: "تصدير",
                    color: "",
                    Details: [
                        { plateCode: 2, plateCodeColor: "ازرق" },
                        { plateCode: 102, plateCodeColor: "كود 2" },
                        { plateCode: 103, plateCodeColor: "كود 3" },
                    ]
                },
                {
                    Code: 20,
                    Type: "دراجة نارية",
                    color: "",
                    Details: [
                        [
                            { plateCode: 3, plateCodeColor: "أبيض" },
                            { plateCode: 102, plateCodeColor: "كود 2" },
                            { plateCode: 103, plateCodeColor: "كود 3" },
                        ]
                    ]
                },
                {
                    Code: 34,
                    Type: "مقطورة",
                    color: "",
                    Details: [{ plateCode: 209, plateCodeColor: "مقطورة" },
                    ]
                }
            ]
        },
        {
            PlateCountryCode: 6,
            PlateCountryName: "UAE",
            PlateCountryNameAr: "أبوظبي",
            ForeignPlateCategory: [
                {
                    Code: 1,
                    Type: "خصوصي",
                    color: "",
                    Details: [
                        { plateCode: 46, plateCodeColor: "الفئة الاولى" },
                        { plateCode: 49, plateCodeColor: 'الفئة الرابعة' },
                        { plateCode: 50, plateCodeColor: 'الفئة الخامسة' },
                        { plateCode: 51, plateCodeColor: 'الفئة السادسة' },
                        { plateCode: 52, plateCodeColor: 'الفئة السابعة' },
                        { plateCode: 53, plateCodeColor: 'الفئة الثامنة' },
                        { plateCode: 54, plateCodeColor: 'الفئة التاسعة' },
                        { plateCode: 55, plateCodeColor: 'الفئة العاشرة' },
                        { plateCode: 56, plateCodeColor: 'الفئة الحادية عشر' },
                        { plateCode: 57, plateCodeColor: 'الفئة الثانية عشر' },
                        { plateCode: 58, plateCodeColor: 'الفئة الثالثة عشر' },
                        { plateCode: 59, plateCodeColor: 'الفئة الرابعة عشر' },
                        { plateCode: 66, plateCodeColor: 'الفئة الخامسة عشر' },
                        { plateCode: 67, plateCodeColor: 'الفئة السادسة عشر' },
                        { plateCode: 68, plateCodeColor: 'الفئة السابعة عشر' },
                        { plateCode: 166, plateCodeColor: 'الفئة خمسون' },
                    ]
                },
                {
                    Code: 2,
                    Type: "عمومي",
                    color: "",
                    Details: [
                        { plateCode: 46, plateCodeColor: "الفئة الاولى" },
                        { plateCode: 47, plateCodeColor: "الفئة الثانية" },
                    ]
                },
                {
                    Code: 7,
                    Type: "تصدير",
                    color: "",
                    Details: [
                        { plateCode: 2, plateCodeColor: "ازرق" },
                        { plateCode: 46, plateCodeColor: "الفئة الاولى" },
                    ]
                },
                {
                    Code: 20,
                    Type: "دراجة نارية",
                    color: "",
                    Details: [
                        { plateCode: 1, plateCodeColor: "احمر" },
                        { plateCode: 46, plateCodeColor: "الفئة الاولى" },
                        { plateCode: 47, plateCodeColor: "الفئة الثانية" },
                        { plateCode: 48, plateCodeColor: "الفئة الثالثة" },
                        { plateCode: 49, plateCodeColor: "الفئة الرابعة" },
                    ]
                },
                {
                    Code: 34,
                    Type: "مقطورة",
                    color: "",
                    Details: [{ plateCode: 46, plateCodeColor: "الفئة الاولى" }]
                }
            ]
        },
        {
            PlateCountryCode: 7,
            PlateCountryName: "UAE",
            PlateCountryNameAr: "الشارقة",
            ForeignPlateCategory: [
                {
                    Code: 1,
                    Type: "خصوصي",
                    color: "",
                    Details: [
                        { plateCode: 3, plateCodeColor: " ابيض" },
                        { plateCode: 46, plateCodeColor: "الفئة الاولى" },
                        { plateCode: 47, plateCodeColor: "الفئة الثانية" },
                        { plateCode: 48, plateCodeColor: "الفئة الثالثة" },
                    ]
                },
                {
                    Code: 2,
                    Type: "عمومي",
                    color: "",
                    Details: [
                        { plateCode: 4, plateCodeColor: " اخضر" },
                        { plateCode: 46, plateCodeColor: "الفئة الاولى" },
                    ]
                },
                {
                    Code: 20,
                    Type: "دراجة نارية",
                    color: "",
                    Details: [{ plateCode: 3, plateCodeColor: "أبيض" }]
                },
                {
                    Code: 34,
                    Type: "مقطورة",
                    color: "",
                    Details: [{ plateCode: 46, plateCodeColor: "الفئة الاولى" }]
                }
            ]
        },
        {
            PlateCountryCode: 8,
            PlateCountryName: "UAE",
            PlateCountryNameAr: "ام القيوين",
            ForeignPlateCategory: [
                {
                    Code: 1,
                    Type: "خصوصي",
                    color: "",
                    Details: [
                        { plateCode: 15, plateCodeColor: "A" },
                        { plateCode: 16, plateCodeColor: "B" },
                        { plateCode: 17, plateCodeColor: "C" },
                        { plateCode: 18, plateCodeColor: "D" },
                        { plateCode: 19, plateCodeColor: "E" },
                        { plateCode: 20, plateCodeColor: "F" },
                        { plateCode: 21, plateCodeColor: "H" },
                        { plateCode: 22, plateCodeColor: "G" },
                        { plateCode: 23, plateCodeColor: "I" },
                        { plateCode: 89, plateCodeColor: "X" },

                    ]
                },
                {
                    Code: 2,
                    Type: "عمومي",
                    color: "",
                    Details: [
                        { plateCode: 4, plateCodeColor: " اخضر" }
                    ]
                },
                {
                    Code: 20,
                    Type: "دراجة نارية",
                    color: "",
                    Details: [{ plateCode: 3, plateCodeColor: "أبيض" }]
                },
                {
                    Code: 34,
                    Type: "مقطورة",
                    color: "",
                    Details: [{ plateCode: 4, plateCodeColor: "أخضر" }]
                }
            ]
        },
        {
            PlateCountryCode: 9,
            PlateCountryName: "UAE",
            PlateCountryNameAr: "الفجيرة",
            ForeignPlateCategory: [
                {
                    Code: 1,
                    Type: "خصوصي",
                    color: "",
                    Details: [
                        { plateCode: 15, plateCodeColor: "A" },
                        { plateCode: 16, plateCodeColor: "B" },
                        { plateCode: 17, plateCodeColor: "C" },
                        { plateCode: 18, plateCodeColor: "D" },
                        { plateCode: 19, plateCodeColor: "E" },
                        { plateCode: 22, plateCodeColor: "G" },
                        { plateCode: 23, plateCodeColor: "I" },
                        { plateCode: 25, plateCodeColor: "K" },
                        { plateCode: 26, plateCodeColor: "V" },
                        { plateCode: 29, plateCodeColor: "M" },
                        { plateCode: 84, plateCodeColor: "R" },
                        { plateCode: 146, plateCodeColor: "S" }
                    ]
                },
                {
                    Code: 2,
                    Type: "عمومي",
                    color: "",
                    Details: [
                        { plateCode: 4, plateCodeColor: " اخضر" }
                    ]
                },
                {
                    Code: 20,
                    Type: "دراجة نارية",
                    color: "",
                    Details: [{ plateCode: 3, plateCodeColor: "أبيض" }]
                },
                {
                    Code: 34,
                    Type: "مقطورة",
                    color: "",
                    Details: [{ plateCode: 15, plateCodeColor: "A" }]
                }
            ]
        }, {
            PlateCountryCode: 10,
            PlateCountryName: "UAE",
            PlateCountryNameAr: "عجمان",
            ForeignPlateCategory: [
                {
                    Code: 1,
                    Type: "خصوصي",
                    color: "",
                    Details: [
                        { plateCode: 15, plateCodeColor: "A" },
                        { plateCode: 16, plateCodeColor: "B" },
                        { plateCode: 17, plateCodeColor: "C" },
                        { plateCode: 18, plateCodeColor: "D" },
                        { plateCode: 19, plateCodeColor: "E" },
                        { plateCode: 21, plateCodeColor: "H" }
                    ]
                },
                {
                    Code: 2,
                    Type: "عمومي",
                    color: "",
                    Details: [
                        { plateCode: 4, plateCodeColor: " اخضر" }
                    ]
                },
                {
                    Code: 20,
                    Type: "دراجة نارية",
                    color: "",
                    Details: [{ plateCode: 3, plateCodeColor: "أبيض" }]
                },
                {
                    Code: 34,
                    Type: "مقطورة",
                    color: "",
                    Details: [{ plateCode: 15, plateCodeColor: "A" }]
                }
            ]
        },
        {
            PlateCountryCode: 11,
            PlateCountryName: "UAE",
            PlateCountryNameAr: "رأس الخيمة",
            ForeignPlateCategory: [
                {
                    Code: 1,
                    Type: "خصوصي",
                    color: "",
                    Details: [
                        { plateCode: 15, plateCodeColor: "A" },
                        { plateCode: 16, plateCodeColor: "B" },
                        { plateCode: 17, plateCodeColor: "C" },
                        { plateCode: 18, plateCodeColor: "D" },
                        { plateCode: 23, plateCodeColor: "I" },
                        { plateCode: 25, plateCodeColor: "K" },
                        { plateCode: 26, plateCodeColor: "V" },
                        { plateCode: 27, plateCodeColor: "Y" },
                        { plateCode: 29, plateCodeColor: "M" },
                        { plateCode: 80, plateCodeColor: "N" },
                        { plateCode: 146, plateCodeColor: "S" },

                    ]
                },
                {
                    Code: 2,
                    Type: "عمومي",
                    color: "",
                    Details: [
                        { plateCode: 4, plateCodeColor: " اخضر" }
                    ]
                },
                {
                    Code: 20,
                    Type: "دراجة نارية",
                    color: "",
                    Details: [{ plateCode: 3, plateCodeColor: "أبيض" }]
                },
                {
                    Code: 34,
                    Type: "مقطورة",
                    color: "",
                    Details: [{ plateCode: 37, plateCodeColor: "34" }]
                }
            ]
        }
    ]
}



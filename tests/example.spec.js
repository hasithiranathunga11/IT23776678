// @ts-check
import { test, expect } from '@playwright/test';

// Positive Test Case: Standard Singlish to Sinhala conversion

test('Pos_Fun_0001 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mama pebaravaari 25 rata yanavaa');
  await page.getByText('මම පෙබරවාරි 25 රට යනවා').click();
});

test('Pos_Fun_0002 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mata 9AM paasalata yanna thiyanavaa, oyaatath maath ekkama yanna puluvan ');
  await page.getByText('මට 9AM පාසලට යන්න තියනවා, ඔයාටත් මාත් එක්කම යන්න පුලුවන් ').click();
});

test('Pos_Fun_0003 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('haal 1kg k milen vaedi unath ganna epaeyi ');
  await page.getByText('හාල් 1kg ක් මිලෙන් වැඩි උනත් ගන්න එපැයි ').click();
});

test('Pos_Fun_0004 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('oyaage computer eka hariyata vaeda karanavadha ?  ');
  await page.getByText('ඔයාගෙ computer එක හරියට වැඩ කරනවද ?  ').click();
});

test('Pos_Fun_0005 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('vahaama ovungee NIC check karanna ');
  await page.getByText('වහාම ඔවුන්ගේ NIC check කරන්න ').click();
});

test('Pos_Fun_0006 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('oyaa eeka harima lassanata pilivelata karalaa thiyanavaa');
  await page.getByText('ඔයා ඒක හරිම ලස්සනට පිලිවෙලට කරලා තියනවා ').click();
});


test('Pos_Fun_0007 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mata zoom meeting ekata enna vidhihak naehae ');
  await page.getByText('මට zoom meeting එකට එන්න විදිහක් නැහැ ').click();
});


test('Pos_Fun_0008 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('suba dhavasak !');
  await page.getByText('සුබ දවසක් ! ').click();
});

test('Pos_Fun_0009 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('apita Rs.5000 k Nayata dhenna puluvandha ? ');
  await page.getByText('අපිට Rs.5000 ක් ණයට දෙන්න පුලුවන්ද ?').click();
});


test('Pos_Fun_0010 Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('hari, mama trip eka yanna ennam ');
  await page.getByText('හරි, මම trip එක යන්න එන්නම් ').click();
});


test('Pos_Fun_0011 Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('karuNaakaralaa mata ethanata yana paara kiyanna puluvandha  ');
  await page.getByText('කරුණාකරලා මට එතනට යන පාර කියන්න පුලුවන්ද ').click();
});

test('Pos_Fun_0012 Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('eeyii, ikmanata meeka karapan ');
  await page.getByText('ඒයී, ඉක්මනට මේක කරපන් ').click();
});


test('Pos_Fun_0013 Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mata vathura thibahayi ');
  await page.getByText('මට වතුර තිබහයි ').click();
});


test('Pos_Fun_0014 Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('hariyata vaeda nisaa mata edhaata enna vidhihak naethiveyi  ');
  await page.getByText('හරියට වැඩ නිසා මට එදාට එන්න විදිහක් නැතිවෙයි ').click();
});

test('Pos_Fun_0015 Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mata paadam karanna oone hodhata exam pass venna ');
  await page.getByText('මට පාඩම් කරන්න ඕනෙ හොදට exam pass වෙන්න ').click();
});

test('Pos_Fun_0016 Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mama iiye pansal giyaa  ');
  await page.getByText('මම ඊයෙ පන්සල් ගියා  ').click();
});

test('Pos_Fun_0017 Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mama dhaen assignment eka karana gaman innee ');
  await page.getByText('මම දැන් assignment එක කරන ගමන් ඉන්නේ ').click();
});

test('Pos_Fun_0018 Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mama heta aluth business ekak patan gannavaa  ');
  await page.getByText('මම හෙට අලුත් business එකක් පටන් ගන්නවා ').click();
});

test('Pos_Fun_0019 Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('oyath enavadha film eka balanna yanna  ');
  await page.getByText('ඔයත් එනවද film එක බලන්න යන්න  ').click();
});

test('Pos_Fun_0020 Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mama Masters karanna rata yanna hithaagena innavaa.                  oyaatath ehema idea ekak thiyanavadha ? ');
  await page.getByText('මම Masters කරන්න රට යන්න හිතාගෙන ඉන්නවා.                  ඔයාටත් එහෙම idea එකක් තියනවද ? ').click();

});

test('Pos_Fun_0021 Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('karuNaakaralaa mata mee PDF eka Email karanna puluvandha ? ');
  await page.getByText('කරුණාකරලා මට මේ PDF එක Email කරන්න පුලුවන්ද ? ').click();
});

test('Pos_Fun_0022 Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mama mee dhaenuyi kaeema hadhalaa ivara unee ');
  await page.getByText('මම මේ දැනුයි කෑම හදලා ඉවර උනේ ').click();
});

test('Pos_Fun_0023 Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('hodhayi hodhayi api ehenam gihin ennamkoo ');
  await page.getByText('හොදයි හොදයි අපි එහෙනම් ගිහින් එන්නම්කෝ ').click();
});

test('Pos_Fun_0024 Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mage medical report ekak thiyanava ganna, dhaen hospital ekata yana gaman, oyaata puluvandha mata udhavvak karanna. adha mata 5PM to 7PM, online lecture ekak thiyanavaa. eeka screen record karalaa dhenna puluvandha, mama oyaalage gedhara ennam Sunday morning, apita ethakota ekathuvelaa paadam karannath puluvannee. After that we will can play cricket. aa anika mata LinkedIn account ekak create karagannath oone oyaagen udhav aragena. ');
  await page.getByText('mage medical report එකක් තියනව ගන්න, දැන් hospital එකට යන ගමන්, ඔයාට පුලුවන්ද මට උදව්වක් කරන්න. අද මට 5PM to 7PM, online lecture එකක් තියනවා. ඒක screen record කරලා දෙන්න පුලුවන්ද, මම ඔයාලගෙ ගෙදර එන්නම් Sunday morning, අපිට එතකොට එකතුවෙලා පාඩම් කරන්නත් පුලුවන්නේ. After that we will can play cricket. ආ අනික මට LinkedIn account එකක් create කරගන්නත් ඕනෙ ඔයාගෙන් උදව් අරගෙන. ').click();
});

// Negative Test cases 

test('Neg_Fun_0001 Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('man kavadhaavath mage same varNaya gaena saeehiimakata pathvunee naee  ');
  await page.getByText('මං කවදාවත් මගෙ සමේ වර්ණය ගැන සෑහීමකට පත්වුනේ නෑ  ').click();
});

test('Neg_Fun_0002 Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mataadhaudheeennakivvaaswimming poolekatapiinannaigenaganna ');
  await page.getByText('මට අද උදේ එන්න කිව්වා swimming pool එකට පීනන්න ඉගෙනගන්න ').click();
});

test('Neg_Fun_0003 Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('adoo ehema karanna epaa ban siraavatama mata hena avula  ');
  await page.getByText('අඩෝ එහෙම කරන්න එපා බං සිරාවටම මට හෙන අවුල  ').click();
});

test('Neg_Fun_0004 Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('ee ginna velaave man pudhuma game ekak dhiila main door eka open karagaththe ');
  await page.getByText('ඒ ගින්න වෙලාවෙ මං පුදුම game එකක් දීල main door එක open කරගත්තෙ ').click();
});

test('Neg_Fun_0005 Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mata          nam       mee      avva    epaa   velaa   thiyenne  anee  sun cream ekakvath   ganna oonee ');
  await page.getByText('මට නම් මේ අව්ව එපා වෙලා තියෙන්නෙ අනේ sun cream එකක්වත් ගන්න ඕනේ ').click();
});

test('Neg_Fun_0006 Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('I am Gayani from Sri Lanka, oyaa gaenath kiyannakoo ');
  await page.getByText('I am ගයනි from Sri Lanka, ඔයා ගැනත් කියන්නකෝ ').click();
});

test('Neg_Fun_0007 Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('eyaalaa birthday party eka kalee sea theme ekata  ');
  await page.getByText('එයාලා birthday party එක කලේ sea theme එකට  ').click();
});

test('Neg_Fun_0008 Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('oyaa eyaava dhannavadha ? eyaa hariima kind girl kenek ');
  await page.getByText('ඔයා එයාව දන්නවද ? එයා හරීම kind girl කෙනෙක් ').click();
});

test('Neg_Fun_0009 Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('eeka nam hariima sad story ekakneedhaanee ');
  await page.getByText('ඒක නම් හරීම sad story එකක් නේද අනේ ').click();
});

test('Neg_Fun_0010 Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('harii ehenam man call eka thiyannam see you soon ');
  await page.getByText('හරී එහෙනම් මං call එක තියන්නම් see you soon ').click();
});

// UI

test('Neg_UI_0001 Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('man paasal yanavaa  ');
  await page.getByText('මන් පාසල් යනවා  ').click();
});

test('Pos_UI_0002 Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('oyaa hari yahapath  ');
  await page.getByText('ඔයා හරි යහපත්  ').click();
});











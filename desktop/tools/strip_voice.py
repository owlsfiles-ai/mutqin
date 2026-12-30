#!/usr/bin/env python3
"""إزالة الصوت كليًا من نسخة سطح المكتب (أمر حمزة 2026-12-25):
لا محرك نطق مضمّن ولا صوت نظام ولا أزرار استماع ولا إعدادات صوت.
يُطبق عند المزامنة من مصدر الهاتف حتى لا يعود الصوت في إصدار لاحق."""
import re

def strip_voice(t: str) -> str:
    # حالة افتراضية وتنقيح: لا حقول صوت (القديمة تُسقط عند التحميل/الاستيراد)
    t = t.replace('voiceAuto:true,', '')
    t = t.replace(',voiceRate:1,', ',')
    t = t.replace('voiceInTests:true,voiceInLessons:true,', '')
    t = re.sub(r'\n if\(v\.voiceRate!==undefined\)\{[^}]*\}', '', t)
    t = t.replace('["voiceAuto","onboarded","voiceInTests","voiceInLessons","vibration","reduceMotion"]',
                  '["onboarded","vibration","reduceMotion"]')
    t = re.sub(r'\nif\(!\[0\.25,0\.5,0\.75,1,1\.25,1\.5,1\.75,2\]\.includes\(state\.voiceRate\)\)state\.voiceRate=1;', '', t)
    # إعدادات: قسم الصوت كله
    t = re.sub(r'\n <section class="settings-group" data-k="صوت[^>]*>.*?</section>(?=\n <section class="settings-group" data-k="مظهر)',
               '', t, flags=re.S)
    t = t.replace('placeholder="صوت، خط، تذكير…"', 'placeholder="خط، مظهر، تذكير…"')
    t = t.replace('const vals={setVoiceInTests:state.voiceInTests!==false,\n setVoiceInLessons:state.voiceInLessons!==false,\n setVoiceAuto:state.voiceAuto!==false,\n ', 'const vals={')
    t = t.replace(',voiceRate:String(state.voiceRate)}', '}')
    t = t.replace('goal:String(state.goal),voiceRate:String(state.voiceRate)}', 'goal:String(state.goal)}')
    for fn in ('setVoiceInTests', 'setVoiceInLessons'):
        t = re.sub(r'\nfunction ' + fn + r'\(on\)\{.*?refreshSettingsInPlace\(\);\}', '', t, flags=re.S)
    t = re.sub(r'\nfunction setVoiceAuto\(on\)\{[^}]*\}', '', t)
    # إعادة التعيين: لا إعدادات صوت تبقى
    t = t.replace('وتبقى إعدادات الصوت والمظهر والخط والخطة', 'وتبقى إعدادات المظهر والخط والخطة')
    t = re.sub(r'\n voiceAuto:state\.voiceAuto,voiceRate:state\.voiceRate,\n voiceInTests:state\.voiceInTests,voiceInLessons:state\.voiceInLessons,', '', t)
    # صفوف الاستماع والتشغيل التلقائي في الأسئلة
    t = re.sub(r'\$\{ttsRow\([^}]*\)\}', '', t)
    t = re.sub(r'autoVoice\([^;]*\);', '', t)
    # كل نداءات إيقاف الصوت
    t = t.replace('stopSpeak();', '')
    # كتلة القراءة الصوتية كلها حتى تكبير اللمس
    t = re.sub(r'/\* قراءة صوتية وعارض ملء الشاشة \*/.*?/\* تكبير وتصغير باللمس',
               '/* عارض ملء الشاشة */\n/* تكبير وتصغير باللمس', t, flags=re.S)
    # اسم صف مرن عام بدل tts-row (يستعمل لرقم الصفحة)
    t = t.replace('tts-row', 'row-flex')
    for bad in ('speechSynthesis', 'SpeechSynthesisUtterance', 'speakText', 'voiceCtx',
                'voiceRate', 'voiceAuto', 'voiceInTests', 'voiceInLessons', 'ttsRow',
                'autoVoice', 'stopSpeak', 'mutqinTTS', 'espeak'):
        assert bad not in t, f'voice remnant: {bad}'
    return t

def strip_voice_css(t: str) -> str:
    return t.replace('tts-row', 'row-flex')

if __name__ == '__main__':
    import pathlib, sys
    root = pathlib.Path(__file__).resolve().parent.parent / 'content'
    for name, fn in (('app.js', strip_voice), ('style.css', strip_voice_css)):
        p = root / name
        p.write_text(fn(p.read_text(encoding='utf-8')), encoding='utf-8')
        print('stripped', name)

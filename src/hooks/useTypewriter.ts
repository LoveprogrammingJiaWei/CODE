import { useState, useEffect } from 'react';

export function useTypewriter(words: string[], typingSpeed = 150, deletingSpeed = 75, pauseTime = 2000) {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);

  useEffect(() => {
    const i = loopNum % words.length;
    const fullText = words[i];

    let timer: NodeJS.Timeout;

    const handleType = () => {
      setText(current => {
        if (isDeleting) {
          return fullText.substring(0, current.length - 1);
        }
        return fullText.substring(0, current.length + 1);
      });
    };

    if (isDeleting) {
      if (text === '') {
        setIsDeleting(false);
        setLoopNum(prev => prev + 1);
        timer = setTimeout(handleType, 500); // 切换到下一个词前的短暂亦停顿
      } else {
        timer = setTimeout(handleType, deletingSpeed);
      }
    } else {
      if (text === fullText) {
        // 完整输出后，停顿 pauseTime (2秒) 再开始删除
        timer = setTimeout(() => setIsDeleting(true), pauseTime);
      } else {
        timer = setTimeout(handleType, typingSpeed);
      }
    }

    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, words, typingSpeed, deletingSpeed, pauseTime]);

  return text;
}

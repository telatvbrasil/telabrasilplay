
export interface M3uChannel {
  title: string;
  url: string;
  logo: string;
  group: string;
}

export const parseM3U = (content: string): M3uChannel[] => {
  if (!content || !content.startsWith('#EXTM3U')) {
    return [];
  }

  const lines = content.split('\n');
  const channels: M3uChannel[] = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (line.startsWith('#EXTINF:')) {
      const infoLine = line;
      const urlLine = lines[i + 1]?.trim();
      
      if (urlLine && !urlLine.startsWith('#')) {
        const title = infoLine.split(',').slice(1).join(',').trim();
        
        const logoMatch = infoLine.match(/tvg-logo="([^"]*)"/);
        const groupMatch = infoLine.match(/group-title="([^"]*)"/);

        channels.push({
          title: title || 'Canal Sem Nome',
          url: urlLine,
          logo: logoMatch ? logoMatch[1] : '',
          group: groupMatch ? groupMatch[1] : 'Outros',
        });
        i++; // Skip the URL line
      }
    }
  }

  return channels;
};

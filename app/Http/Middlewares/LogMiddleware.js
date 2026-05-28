const fs = require('fs');
const path = require('path');

class LogMiddleware {
    handle(req, res, next) {
        const now = new Date().toISOString();
        const logMessage = `[${now}] ${req.method} :: ${req.originalUrl}`;

        // 1. Exibe no terminal
        console.log(logMessage);

        // 2. Define o caminho do arquivo
        const logPath = path.join(__dirname, '../../../storage/logs/log.txt');

        // 3. Garante que a pasta 'storage/logs' existe para não dar erro
        const logDir = path.dirname(logPath);
        if (!fs.existsSync(logDir)) {
            fs.mkdirSync(logDir, { recursive: true });
        }

        // 4. Escreve no arquivo (append adiciona ao final sem apagar o que já existe)
        fs.appendFileSync(logPath, logMessage + '\n');

        // 5. Libera para o próximo passo
        next();
    }
}

module.exports = new LogMiddleware();
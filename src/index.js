// Main Worker code for ADIF SignalR proxy

class ADIFSignalRProxy {
    constructor() {
        this.connection = null;
    }

    connect(url) {
        this.connection = new signalR.HubConnectionBuilder()
            .withUrl(url)
            .build();

        this.connection.onclose(() => this.onClose());
        return this.connection.start();
    }

    onClose() {
        console.log('Connection closed.');
        // Handle reconnection logic here
    }

    async sendMessage(message) {
        if (this.connection) {
            return await this.connection.invoke('SendMessage', message);
        }
    }

    // Additional methods for handling incoming messages etc.
}

const proxy = new ADIFSignalRProxy();
proxy.connect('https://your-signalr-url');